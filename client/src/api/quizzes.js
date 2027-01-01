const API_URL = import.meta.env.VITE_API_URL
const authHeader = () => ({
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type':'application/json'
})

export const quizApi = {
	getQuizzes : async () => {
		const response = await fetch(`${API_URL}/quizzes`, {
			method:'GET',
			headers:authHeader(),
		})
		if(!response.ok)throw new Error("Server Error. Please Stand By...")
			return response.json()
	},


	updateTitle : async (id, update) => {
		try{
			const response = await fetch(`${API_URL}/quizzes/${id}`,{
			        method:'PUT',
			        headers:authHeader(),
			        body:JSON.stringify({update})
			})
			if(!response.ok)throw new Error('Server Error. Please Stand By...')
		}catch(err){
			if(err.name === 'TypeError' || err.message === 'Failed to fetch')
			        throw new Error('Server Error. Please Stand By...')
			throw err
		}
	},

	Delete : async (id) => {
		try{
			const response = await fetch(`${API_URL}/quizzes/${id}`, {
			        method:'DELETE',
			        headers:authHeader()
			})
			if(!response.ok)throw new Error('Failed to delete the quiz')
		}catch(err){
			if(err.name === 'TypeError' || err.message === 'Failed to fetch')
			        throw new Error('Server Error. Please Stand By...')
			throw err
		}
	},

	add : async (title) => {
		try{
			const response = await fetch(`${API_URL}/quizzes`, {
				method:'POST',
				headers:authHeader(),
				body:JSON.stringify({title:title.trim()})
			})
			if(!response.ok) throw new Error(data?.error || "Server Error. Please Stand By...")
		}catch(err){
			if(err.name === 'TypeError' || err.nessage === 'Failed to fetch')
				throw new Error('Server Error. Please Stand By...')
			throw err;
		}
	}
	
}
