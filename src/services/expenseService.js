import { db } from "./db";
const expenseService = {
  async list() {
    return db.expenses.orderBy("createdAt").reverse().toArray();
  },
  async create(expense) {
    await db.expenses.add(expense);
    return expense;
  },
  async update(id, changes) {
    await db.expenses.update(id, changes);
    const updated = await db.expenses.get(id);
    if (!updated) {
      throw new Error("Expense not found.");
    }
    return updated;
  },
  async remove(id) {
    await db.expenses.delete(id);
  }
};
export {
  expenseService
};
