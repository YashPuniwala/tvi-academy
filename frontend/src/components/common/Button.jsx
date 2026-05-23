import { Link } from "react-router-dom";

export default function Button({
  children,
  onClick,
  to,
  variant = "yellow",
  className = "",
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition ${variant === "yellow" ? "bg-yellow-300 text-black hover:shadow-[0_0_35px_rgba(250,204,21,0.35)]" : variant === "purple" ? "border border-violet-500 bg-violet-950/50 text-yellow-200 hover:border-yellow-300" : variant === "green" ? "bg-green-500 text-black hover:bg-green-400" : "border border-zinc-700 text-white hover:border-yellow-300"} ${className}`;
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
