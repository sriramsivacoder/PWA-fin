import { create } from "zustand";
import { investmentService } from "../services/investmentService";
import { getErrorMessage } from "../utils/errors";
const useInvestmentStore = create((set, get) => ({
  investments: [],
  loading: false,
  error: null,
  hasHydrated: false,
  hydrate: async () => {
    if (get().hasHydrated) return;
    set({ loading: true, error: null });
    try {
      const investments = await investmentService.list();
      set({ investments, hasHydrated: true });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  addInvestment: async (investment) => {
    try {
      const created = await investmentService.create(investment);
      set((state) => ({ investments: [created, ...state.investments], error: null }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  updateInvestment: async (id, changes) => {
    try {
      const updated = await investmentService.update(id, changes);
      set((state) => ({
        investments: state.investments.map((investment) => investment.id === id ? updated : investment),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  deleteInvestment: async (id) => {
    try {
      await investmentService.remove(id);
      set((state) => ({
        investments: state.investments.filter((investment) => investment.id !== id),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  }
}));
export {
  useInvestmentStore
};
