import { cn } from "../../utils/cn";
function IconButton({ label, children, className, tone = "default", ...props }) {
  return <button
    type="button"
    aria-label={label}
    title={label}
    className={cn(
      "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-dark-300 transition hover:bg-white/10",
      tone === "danger" && "text-secondary-300 hover:border-secondary-400/40 hover:bg-secondary-500/10",
      tone === "success" && "text-primary-300 hover:border-primary-400/40 hover:bg-primary-500/10",
      className
    )}
    {...props}
  >
      {children}
    </button>;
}
export {
  IconButton
};
