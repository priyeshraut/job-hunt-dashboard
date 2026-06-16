export default function Card({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-900/80
        backdrop-blur-xl
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-sky-500/30
        hover:shadow-[0_0_30px_rgba(14,165,233,0.15)]
        ${className}
      `}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-linear-to-br from-sky-500/5 to-transparent" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}