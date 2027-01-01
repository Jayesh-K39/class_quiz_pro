import verifier from '../middleware/verifier.js'
import express from 'express'
import pool from '../db.js'
const router = express.Router()


//Fetching Quizzes:
router.get('/', verifier, async (request, response)=>{
	try{
		const [quizzes] = 
		await pool.query('select * from quizzes where teacher_id=?',[request.teacher.id])
		response.status(200).json({quizzes})
	}
	catch{response.sendStatus(500)}
})


// ----------------------------------------------------------------------------------------------- 
// Adding a quiz:
router.post('/', verifier, async (request, response)=>{
	const title = request.body.title?.trim()
	if(!title)return response.sendStatus(400)
	try{
		await pool.query('insert into quizzes (teacher_id, title) values(?,?)',
		[request.teacher.id,title])
		response.sendStatus(201);	
	}
	catch{
		response.sendStatus(500);
	}
})

// -----------------------------------------------------------------------------------------------
// Updating a Quiz Title:
router.put('/:id', verifier, async (request, response)=>{
	const update = request.body.update?.trim()
	if(!update)return response.sendStatus(400)
	try{
		const [result] = await pool.query('update quizzes set title=? where id=? and teacher_id=?', 
		[update, request.params.id,request.teacher.id])
		if(result.affectedRows === 0)
			return response.sendStatus(404)
		response.sendStatus(200)
	}
	catch{response.sendStatus(500)}
})

// -----------------------------------------------------------------------------------------------
// Deleting a Quiz:
router.delete('/:id', verifier, async (request, response)=>{
	try{
		const [result] = await pool.query('delete from quizzes where id=? and teacher_id=?',
		[request.params.id, request.teacher.id])
		if(result.affectedRows === 0)
			return response.sendStatus(404)
		response.sendStatus(200)
	}
	catch{response.sendStatus(500)}	
})

// -----------------------------------------------------------------------------------------------
// Fetching all questions from a quiz:
router.get('/:id/questions', verifier, async (request, response)=>{
	try{
		const [quiz] = await pool.query('select * from quizzes where id=? and teacher_id=?',
		[request.params.id, request.teacher.id])
		if(quiz.length === 0) return response.sendStatus(403)
		const [questions] =
		await pool.query('select * from questions where quiz_id=?',[request.params.id])
		response.status(200).json({questions})
	}
	catch{response.sendStatus(500)}
})

// -----------------------------------------------------------------------------------------------
// Adding a question to a quiz:
router.post('/:id/questions', verifier, async (request, response)=>{

	const quizId = request.params.id
	const questionData = {
		question_text : request.body.question_text?.trim(),
		option_a : request.body.option_a?.trim(),
		option_b : request.body.option_b?.trim(),
		option_c : request.body.option_c?.trim(),
		option_d : request.body.option_d?.trim(),
		correct_option : request.body.correct_option?.trim()
	}

	const fields = Object.values(questionData)
	if(fields.some(field => !field))
		return response.status(400).json({error:'None of the options can be empty'})
	
	if(!['A', 'B', 'C', 'D'].includes(questionData.correct_option))
		return response.status(400).json({error:'The correct option shall only include either A,B,C or D'})

	const options = [questionData.option_a, 
	questionData.option_b, 
	questionData.option_c, 
	questionData.option_d
	]

	if(new Set(options).size !== options.length){
		return response.status(400).json({error:"All the options must be unique"})
	}

	try{
		const [quiz] = await pool.query('select * from quizzes where id=? and teacher_id=?',
		[quizId, request.teacher.id])
		if(quiz.length === 0) return response.status(403).json({error:'Invalid quiz id'})
		const [countResult] = await pool.query('Select count(*) as count from questions where quiz_id=?',[quizId])
		const order_index = countResult[0].count

		const [insertResult] = await pool.query(
		`insert into questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_index) 
		values(?,?,?,?,?,?,?,?)`,
		[quizId, ...fields, order_index])

		const question = {id:insertResult.insertId, quiz_id:quizId, order_index, ...questionData}
		response.status(201).json({message:'Question Created', question})
	}
	catch{response.status(500).json({error:'Server Error. Please Stand By...'})}
})

export default router

// -----------------------------------------------------------------------------------------------
