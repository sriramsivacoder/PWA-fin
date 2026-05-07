import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";
function Modal({ open, title, children, onClose }) {
  return <AnimatePresence>
      {open ? <div className="fixed inset-0 z-50 flex items-end justify-center bg-dark-950/80 px-3 pb-3 backdrop-blur-sm sm:items-center">
          <motion.div
    initial={{ opacity: 0, y: 32, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 24, scale: 0.98 }}
    transition={{ duration: 0.18 }}
    className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-dark-900 p-4 shadow-2xl shadow-black/40"
  >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <IconButton label="Close" onClick={onClose}>
                <X className="h-5 w-5" />
              </IconButton>
            </div>
            {children}
          </motion.div>
        </div> : null}
    </AnimatePresence>;
}
export {
  Modal
};
