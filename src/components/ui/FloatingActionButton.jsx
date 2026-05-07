import { Plus } from "lucide-react";
import { cn } from "../../utils/cn";
function FloatingActionButton({ label, icon, className, ...props }) {
  return <button
    type="button"
    aria-label={label}
    title={label}
    className={cn(
      "fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-400 text-dark-950 shadow-glow transition hover:bg-primary-300 sm:right-[calc(50%-18rem)]",
      className
    )}
    {...props}
  >
      {icon ?? <Plus className="h-6 w-6" />}
    </button>;
}
export {
  FloatingActionButton
};
