import { AnimatePresence, motion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "../components/navigation/BottomNav";
import { ToastViewport } from "../components/ui/ToastViewport";
import { useFinanceHydration } from "../hooks/useFinanceHydration";
function AppLayout() {
  const location = useLocation();
  useFinanceHydration();
  return <div className="min-h-screen bg-dark-950 text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col">
        <main className="flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
    key={location.pathname}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.18, ease: "easeOut" }}
  >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <BottomNav />
      <ToastViewport />
    </div>;
}
export {
  AppLayout
};
