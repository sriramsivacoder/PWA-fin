import { motion } from "framer-motion";
import { cn } from "../../utils/cn";
const toneClasses = {
  primary: "from-primary-400/18 to-primary-400/5 text-primary-300",
  secondary: "from-secondary-400/18 to-secondary-400/5 text-secondary-300",
  sky: "from-sky-400/18 to-sky-400/5 text-sky-300",
  dark: "from-dark-500/20 to-dark-600/5 text-dark-300"
};
function StatCard({ label, value, helper, icon, tone = "dark" }) {
  return <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("rounded-2xl border border-white/10 bg-gradient-to-br p-4", toneClasses[tone])}
  >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase text-dark-400">{label}</p>
        {icon ? <div className="text-current">{icon}</div> : null}
      </div>
      <p className="break-words text-xl font-bold tracking-normal text-white">{value}</p>
      {helper ? <p className="mt-1 text-xs text-dark-400">{helper}</p> : null}
    </motion.div>;
}
export {
  StatCard
};
