import { cn } from "../../utils/cn";
function EmptyState({ title, description, action, className }) {
  return <div
    className={cn(
      "grid place-items-center rounded-2xl border border-dashed border-white/10 bg-white/[0.03] px-5 py-10 text-center",
      className
    )}
  >
      <div className="max-w-xs">
        <p className="text-base font-semibold text-white">{title}</p>
        {description ? <p className="mt-2 text-sm leading-6 text-dark-400">{description}</p> : null}
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>;
}
export {
  EmptyState
};
