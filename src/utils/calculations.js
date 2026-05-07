import { EXPENSE_CATEGORIES, WALLET_ACCOUNTS } from "../types/finance";
import { lastMonthKeys, monthLabel, toMonthKey } from "./date";
function getTotalExpenses(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}
function getExpenseCategoryBreakdown(expenses) {
  return EXPENSE_CATEGORIES.map((category) => ({
    name: category,
    value: expenses.filter((expense) => expense.category === category).reduce((total, expense) => total + expense.amount, 0)
  })).filter((item) => item.value > 0);
}
function getMonthlyExpenseSeries(expenses, months = 6) {
  return lastMonthKeys(months).map((month) => ({
    month: monthLabel(month),
    value: expenses.filter((expense) => toMonthKey(expense.date) === month).reduce((total, expense) => total + expense.amount, 0)
  }));
}
function getBorrowingSummary(borrowings) {
  return borrowings.reduce(
    (summary, item) => {
      if (item.status === "Paid") {
        return { ...summary, settled: summary.settled + item.amount };
      }
      if (item.type === "Given") {
        return { ...summary, toReceive: summary.toReceive + item.amount };
      }
      return { ...summary, toPay: summary.toPay + item.amount };
    },
    { toReceive: 0, toPay: 0, settled: 0 }
  );
}
function getInvestmentSummary(investments) {
  const invested = investments.reduce((total, item) => total + item.investedAmount, 0);
  const current = investments.reduce((total, item) => total + item.currentValue, 0);
  return {
    invested,
    current,
    profitLoss: current - invested,
    profitLossPercent: invested > 0 ? (current - invested) / invested * 100 : 0
  };
}
function getInvestmentAllocation(investments) {
  return investments.reduce((items, investment) => {
    const existing = items.find((item) => item.name === investment.type);
    if (existing) {
      existing.value += investment.currentValue;
      return items;
    }
    return [...items, { name: investment.type, value: investment.currentValue }];
  }, []).filter((item) => item.value > 0);
}
function getWalletBalances(wallet, expenses) {
  const balances = WALLET_ACCOUNTS.reduce(
    (acc, account) => ({ ...acc, [account]: 0 }),
    {}
  );
  wallet.forEach((transaction) => {
    balances[transaction.account] += transaction.type === "Credit" ? transaction.amount : -transaction.amount;
  });
  expenses.forEach((expense) => {
    balances[expense.paymentType] -= expense.amount;
  });
  const accounts = WALLET_ACCOUNTS.map((account) => ({ account, balance: balances[account] }));
  return {
    accounts,
    total: accounts.reduce((total, item) => total + item.balance, 0)
  };
}
function getTotalBalance(args) {
  const walletTotal = getWalletBalances(args.wallet, args.expenses).total;
  const investmentTotal = getInvestmentSummary(args.investments).current;
  const borrowing = getBorrowingSummary(args.borrowings);
  return walletTotal + investmentTotal + borrowing.toReceive - borrowing.toPay;
}
function getRecentActivity(args) {
  const expenseItems = args.expenses.map((expense) => ({
    id: expense.id,
    title: expense.category,
    subtitle: expense.note || expense.paymentType,
    amount: -expense.amount,
    date: expense.date,
    kind: "expense"
  }));
  const walletItems = args.wallet.map((transaction) => ({
    id: transaction.id,
    title: `${transaction.account} ${transaction.type}`,
    subtitle: transaction.note || "Wallet movement",
    amount: transaction.type === "Credit" ? transaction.amount : -transaction.amount,
    date: transaction.date,
    kind: "wallet"
  }));
  const borrowingItems = args.borrowings.map((borrowing) => ({
    id: borrowing.id,
    title: borrowing.type === "Given" ? `Lent to ${borrowing.person}` : `Borrowed from ${borrowing.person}`,
    subtitle: borrowing.status,
    amount: borrowing.type === "Given" ? borrowing.amount : -borrowing.amount,
    date: borrowing.dueDate,
    kind: "borrowing"
  }));
  const investmentItems = args.investments.map((investment) => ({
    id: investment.id,
    title: investment.type,
    subtitle: investment.platform,
    amount: investment.currentValue,
    date: investment.date,
    kind: "investment"
  }));
  return [...expenseItems, ...walletItems, ...borrowingItems, ...investmentItems].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 8);
}
export {
  getBorrowingSummary,
  getExpenseCategoryBreakdown,
  getInvestmentAllocation,
  getInvestmentSummary,
  getMonthlyExpenseSeries,
  getRecentActivity,
  getTotalBalance,
  getTotalExpenses,
  getWalletBalances
};
