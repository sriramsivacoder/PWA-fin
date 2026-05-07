import { db } from "./db";
const borrowingService = {
  async list() {
    return db.borrowings.orderBy("createdAt").reverse().toArray();
  },
  async create(borrowing) {
    await db.borrowings.add(borrowing);
    return borrowing;
  },
  async update(id, changes) {
    await db.borrowings.update(id, changes);
    const updated = await db.borrowings.get(id);
    if (!updated) {
      throw new Error("Borrowing not found.");
    }
    return updated;
  },
  async remove(id) {
    await db.borrowings.delete(id);
  }
};
export {
  borrowingService
};
