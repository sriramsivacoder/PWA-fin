import Dexie from "dexie";
class ExpenseTrackerDatabase extends Dexie {
  expenses;
  borrowings;
  investments;
  wallet;
  constructor() {
    super("ExpenseTrackerDB");
    this.version(1).stores({
      expenses: "id, category, paymentType, date, createdAt",
      borrowings: "id, person, type, status, dueDate, createdAt",
      investments: "id, type, platform, date, createdAt",
      wallet: "id, account, type, date, createdAt"
    });
  }
}
const db = new ExpenseTrackerDatabase();
export {
  ExpenseTrackerDatabase,
  db
};
