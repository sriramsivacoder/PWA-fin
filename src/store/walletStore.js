import { create } from "zustand";
import { walletService } from "../services/walletService";
import { getErrorMessage } from "../utils/errors";
const useWalletStore = create((set, get) => ({
  wallet: [],
  loading: false,
  error: null,
  hasHydrated: false,
  hydrate: async () => {
    if (get().hasHydrated) return;
    set({ loading: true, error: null });
    try {
      const wallet = await walletService.list();
      set({ wallet, hasHydrated: true });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  addWalletTransaction: async (transaction) => {
    try {
      const created = await walletService.create(transaction);
      set((state) => ({ wallet: [created, ...state.wallet], error: null }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  updateWalletTransaction: async (id, changes) => {
    try {
      const updated = await walletService.update(id, changes);
      set((state) => ({
        wallet: state.wallet.map((transaction) => transaction.id === id ? updated : transaction),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  deleteWalletTransaction: async (id) => {
    try {
      await walletService.remove(id);
      set((state) => ({
        wallet: state.wallet.filter((transaction) => transaction.id !== id),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  }
}));
export {
  useWalletStore
};
