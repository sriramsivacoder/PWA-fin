import { db } from "./db";
const walletService = {
  async list() {
    return db.wallet.orderBy("createdAt").reverse().toArray();
  },
  async create(transaction) {
    await db.wallet.add(transaction);
    return transaction;
  },
  async update(id, changes) {
    await db.wallet.update(id, changes);
    const updated = await db.wallet.get(id);
    if (!updated) {
      throw new Error("Wallet transaction not found.");
    }
    return updated;
  },
  async remove(id) {
    await db.wallet.delete(id);
  }
};
export {
  walletService
};
