import { cn } from "../../utils/cn";
function FieldShell({ label, error, children }) {
  return <label className="grid gap-2">
      <span className="text-xs font-semibold uppercase text-dark-500">{label}</span>
      {children}
      {error ? <span className="text-xs font-medium text-secondary-300">{error}</span> : null}
    </label>;
}
function Input({ label, error, className, ...props }) {
  return <FieldShell label={label} error={error}>
      <input
    className={cn(
      "min-h-12 rounded-xl border border-white/10 bg-dark-950/80 px-4 text-sm text-white outline-none transition placeholder:text-dark-600 focus:border-primary-400/70 focus:ring-2 focus:ring-primary-400/10",
      className
    )}
    {...props}
  />
    </FieldShell>;
}
function Select({ label, error, options, className, ...props }) {
  return <FieldShell label={label} error={error}>
      <select
    className={cn(
      "min-h-12 rounded-xl border border-white/10 bg-dark-950/80 px-4 text-sm text-white outline-none transition focus:border-primary-400/70 focus:ring-2 focus:ring-primary-400/10",
      className
    )}
    {...props}
  >
        {options.map((option) => <option key={option} value={option}>
            {option}
          </option>)}
      </select>
    </FieldShell>;
}
function Textarea({ label, error, className, ...props }) {
  return <FieldShell label={label} error={error}>
      <textarea
    className={cn(
      "min-h-24 resize-none rounded-xl border border-white/10 bg-dark-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-dark-600 focus:border-primary-400/70 focus:ring-2 focus:ring-primary-400/10",
      className
    )}
    {...props}
  />
    </FieldShell>;
}
export {
  Input,
  Select,
  Textarea
};
