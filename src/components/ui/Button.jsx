import { cn } from "../../utils/cn";
const variantClasses = {
  primary: "bg-primary-400 text-dark-950 shadow-glow hover:bg-primary-300",
  secondary: "border border-white/10 bg-dark-800 text-white hover:bg-dark-700",
  ghost: "text-dark-300 hover:bg-white/5",
  danger: "bg-secondary-500 text-white hover:bg-secondary-400"
};
function Button({ className, variant = "primary", icon, fullWidth, children, ...props }) {
  return <button
    className={cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
      variantClasses[variant],
      fullWidth && "w-full",
      className
    )}
    {...props}
  >
      {icon}
      {children}
    </button>;
}
export {
  Button
};
