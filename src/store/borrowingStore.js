import { create } from "zustand";
import { borrowingService } from "../services/borrowingService";
import { getErrorMessage } from "../utils/errors";
const useBorrowingStore = create((set, get) => ({
  borrowings: [],
  loading: false,
  error: null,
  hasHydrated: false,
  hydrate: async () => {
    if (get().hasHydrated) return;
    set({ loading: true, error: null });
    try {
      const borrowings = await borrowingService.list();
      set({ borrowings, hasHydrated: true });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  addBorrowing: async (borrowing) => {
    try {
      const created = await borrowingService.create(borrowing);
      set((state) => ({ borrowings: [created, ...state.borrowings], error: null }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  updateBorrowing: async (id, changes) => {
    try {
      const updated = await borrowingService.update(id, changes);
      set((state) => ({
        borrowings: state.borrowings.map((borrowing) => borrowing.id === id ? updated : borrowing),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },
  deleteBorrowing: async (id) => {
    try {
      await borrowingService.remove(id);
      set((state) => ({
        borrowings: state.borrowings.filter((borrowing) => borrowing.id !== id),
        error: null
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  }
}));
export {
  useBorrowingStore
};
