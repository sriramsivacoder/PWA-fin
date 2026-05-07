import { cn } from "../../utils/cn";
function ListItem({ title, subtitle, amount, amountTone = "neutral", meta, actions }) {
  return <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-dark-900/70 p-3">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-white">{title}</p>
        {subtitle ? <p className="mt-0.5 truncate text-xs text-dark-500">{subtitle}</p> : null}
        {meta ? <div className="mt-2">{meta}</div> : null}
      </div>
      {amount ? <p
    className={cn(
      "shrink-0 text-right text-sm font-bold",
      amountTone === "positive" && "text-primary-300",
      amountTone === "negative" && "text-secondary-300",
      amountTone === "neutral" && "text-white"
    )}
  >
          {amount}
        </p> : null}
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>;
}
export {
  ListItem
};
