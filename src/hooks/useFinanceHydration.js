import { useEffect } from "react";
import { useBorrowingStore } from "../store/borrowingStore";
import { useExpenseStore } from "../store/expenseStore";
import { useInvestmentStore } from "../store/investmentStore";
import { useWalletStore } from "../store/walletStore";
function useFinanceHydration() {
  const hydrateExpenses = useExpenseStore((state) => state.hydrate);
  const hydrateBorrowings = useBorrowingStore((state) => state.hydrate);
  const hydrateInvestments = useInvestmentStore((state) => state.hydrate);
  const hydrateWallet = useWalletStore((state) => state.hydrate);
  const expenseLoading = useExpenseStore((state) => state.loading);
  const borrowingLoading = useBorrowingStore((state) => state.loading);
  const investmentLoading = useInvestmentStore((state) => state.loading);
  const walletLoading = useWalletStore((state) => state.loading);
  const loading = expenseLoading || borrowingLoading || investmentLoading || walletLoading;
  useEffect(() => {
    void Promise.all([hydrateExpenses(), hydrateBorrowings(), hydrateInvestments(), hydrateWallet()]);
  }, [hydrateBorrowings, hydrateExpenses, hydrateInvestments, hydrateWallet]);
  return { loading };
}
export {
  useFinanceHydration
};
