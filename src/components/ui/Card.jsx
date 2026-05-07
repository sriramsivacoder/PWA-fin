import { cn } from "../../utils/cn";
function Card({ className, ...props }) {
  return <div
    className={cn("rounded-2xl border border-white/10 bg-dark-900/80 p-4 shadow-xl shadow-dark-950/30", className)}
    {...props}
  />;
}
export {
  Card
};
