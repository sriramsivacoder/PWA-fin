import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { BorrowingsPage } from "../pages/BorrowingsPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ExpensesPage } from "../pages/ExpensesPage";
import { InvestmentsPage } from "../pages/InvestmentsPage";
import { WalletPage } from "../pages/WalletPage";
function AppRoutes() {
  return <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="borrowings" element={<BorrowingsPage />} />
        <Route path="investments" element={<InvestmentsPage />} />
        <Route path="wallet" element={<WalletPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>;
}
export {
  AppRoutes
};
