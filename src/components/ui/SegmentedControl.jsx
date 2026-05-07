import { cn } from "../../utils/cn";
function SegmentedControl({ value, options, onChange }) {
  return <div className="flex rounded-2xl border border-white/10 bg-dark-900 p-1">
      {options.map((option) => <button
    key={option}
    type="button"
    onClick={() => onChange(option)}
    className={cn(
      "min-h-10 flex-1 rounded-xl px-3 text-xs font-semibold text-dark-400 transition",
      value === option && "bg-primary-400 text-dark-950"
    )}
  >
          {option}
        </button>)}
    </div>;
}
export {
  SegmentedControl
};
