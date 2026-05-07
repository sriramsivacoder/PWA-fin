import { db } from "./db";
const investmentService = {
  async list() {
    return db.investments.orderBy("createdAt").reverse().toArray();
  },
  async create(investment) {
    await db.investments.add(investment);
    return investment;
  },
  async update(id, changes) {
    await db.investments.update(id, changes);
    const updated = await db.investments.get(id);
    if (!updated) {
      throw new Error("Investment not found.");
    }
    return updated;
  },
  async remove(id) {
    await db.investments.delete(id);
  }
};
export {
  investmentService
};
