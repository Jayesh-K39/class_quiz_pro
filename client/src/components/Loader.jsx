export default function Loader({
  message = "Loading...",
  variant = "spinner", // "spinner" | "skeleton" | "dots"
  fullscreen = false,
  className = "",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={[
        "flex flex-col items-center justify-center text-center",
        fullscreen ? "min-h-[60vh] p-8" : "p-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {variant === "spinner" && (
        <div
          className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
          aria-hidden="true"
        />
      )}

      {variant === "dots" && (
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-600 [animation-delay:-0.3s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-600 [animation-delay:-0.15s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-600" />
        </div>
      )}

      <p className="mt-4 text-sm font-medium text-slate-400">{message}</p>
    </div>
  );
}
