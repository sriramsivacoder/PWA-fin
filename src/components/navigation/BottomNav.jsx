import { BarChart3, CreditCard, HandCoins, Home, Landmark } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";
const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Expenses", href: "/expenses", icon: CreditCard },
  { label: "Borrow", href: "/borrowings", icon: HandCoins },
  { label: "Invest", href: "/investments", icon: BarChart3 },
  { label: "Wallet", href: "/wallet", icon: Landmark }
];
function BottomNav() {
  return <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-dark-950/90 px-3 py-2 backdrop-blur-xl safe-bottom">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1 rounded-2xl border border-white/10 bg-dark-900/80 p-1 shadow-2xl shadow-dark-950/50">
        {navItems.map((item) => <NavLink
    key={item.href}
    to={item.href}
    end={item.href === "/"}
    className={({ isActive }) => cn(
      "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium text-dark-500 transition",
      isActive && "bg-primary-400 text-dark-950 shadow-glow",
      !isActive && "hover:bg-white/5 hover:text-dark-200"
    )}
    aria-label={item.label}
  >
            <item.icon className="h-5 w-5" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>)}
      </div>
    </nav>;
}
export {
  BottomNav
};
