import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useToastStore } from "../../store/toastStore";
const iconByType = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info
};
function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);
  return <div className="fixed inset-x-3 top-3 z-[60] mx-auto grid max-w-md gap-2">
      <AnimatePresence>
        {toasts.map((toast) => {
    const Icon = iconByType[toast.type];
    return <motion.div
      key={toast.id}
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark-900/95 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl"
    >
              <Icon className={`mt-0.5 h-5 w-5 ${
                toast.type === 'error' ? 'text-secondary-400' :
                toast.type === 'success' ? 'text-primary-400' :
                'text-sky-400'
              }`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">{toast.title}</p>
                {toast.message ? <p className="mt-0.5 text-xs leading-5 text-dark-400">{toast.message}</p> : null}
              </div>
              <button
      type="button"
      aria-label="Dismiss notification"
      className="rounded-lg p-1 text-dark-500 transition hover:bg-white/5 hover:text-white"
      onClick={() => removeToast(toast.id)}
    >
                <X className="h-4 w-4" />
              </button>
            </motion.div>;
  })}
      </AnimatePresence>
    </div>;
}
export {
  ToastViewport
};
