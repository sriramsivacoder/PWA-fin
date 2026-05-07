import { create } from "zustand";
import { expenseService } from "../services/expenseService";
import { getErrorMessage } from "../utils/errors";
const useExpenseStore = create((set, get) => ({
  expenses: [],
  loading: false,
  error: null,
  hasHydrated: false,
  hydrate: async () => {
    if (get().hasHydrated) return;
    set({ loading: true, error: null });
    try {
      const expenses = await expenseService.list();
      set({ expenses, hasHydrated: true });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  addExpense: async (expense) => {
    try {
      const created = await expenseService.create(expense);
      set((state) => ({ expenses: [created, ...state.expenses], error: null }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  updateExpense: async (id, changes) => {
    try {
      const updated = await expenseService.update(id, changes);
      set((state) => ({
        expenses: state.expenses.map((expense) => expense.id === id ? updated : expense),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  deleteExpense: async (id) => {
    try {
      await expenseService.remove(id);
      set((state) => ({ expenses: state.expenses.filter((expense) => expense.id !== id), error: null }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  }
}));
export {
  useExpenseStore
};
