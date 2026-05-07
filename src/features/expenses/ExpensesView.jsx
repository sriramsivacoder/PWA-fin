import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarDays, Edit3, Filter, Plus, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { EmptyState } from "../../components/ui/EmptyState";
import { FloatingActionButton } from "../../components/ui/FloatingActionButton";
import { IconButton } from "../../components/ui/IconButton";
import { Input, Select } from "../../components/ui/Field";
import { ListItem } from "../../components/ui/ListItem";
import { Modal } from "../../components/ui/Modal";
import { PageHeader } from "../../components/ui/PageHeader";
import { Skeleton } from "../../components/ui/Skeleton";
import { StatCard } from "../../components/ui/StatCard";
import { useModal } from "../../hooks/useModal";
import { useExpenseStore } from "../../store/expenseStore";
import { useToastStore } from "../../store/toastStore";
import { EXPENSE_CATEGORIES } from "../../types/finance";
import { getExpenseCategoryBreakdown, getMonthlyExpenseSeries, getTotalExpenses } from "../../utils/calculations";
import { formatCurrency } from "../../utils/currency";
import { formatDate, todayISO, toMonthKey } from "../../utils/date";
import { getErrorMessage } from "../../utils/errors";
import { createId } from "../../utils/id";
import { ExpenseForm } from "./ExpenseForm";
function ExpensesView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const formModal = useModal();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("");
  const expenses = useExpenseStore((state) => state.expenses);
  const loading = useExpenseStore((state) => state.loading);
  const addExpense = useExpenseStore((state) => state.addExpense);
  const updateExpense = useExpenseStore((state) => state.updateExpense);
  const deleteExpense = useExpenseStore((state) => state.deleteExpense);
  const addToast = useToastStore((state) => state.addToast);
  useEffect(() => {
    if (searchParams.get("action") === "add") {
      formModal.show();
      setSearchParams({}, { replace: true });
    }
  }, [formModal, searchParams, setSearchParams]);
  const filteredExpenses = useMemo(
    () => expenses.filter((expense) => {
      const categoryMatch = categoryFilter === "All" || expense.category === categoryFilter;
      const monthMatch = !monthFilter || toMonthKey(expense.date) === monthFilter;
      return categoryMatch && monthMatch;
    }),
    [categoryFilter, expenses, monthFilter]
  );
  const monthlySeries = getMonthlyExpenseSeries(expenses);
  const categoryBreakdown = getExpenseCategoryBreakdown(filteredExpenses);
  const total = getTotalExpenses(filteredExpenses);
  const currentMonthTotal = getTotalExpenses(expenses.filter((expense) => toMonthKey(expense.date) === toMonthKey(todayISO())));
  async function handleSubmit(data) {
    try {
      if (formModal.item) {
        await updateExpense(formModal.item.id, { ...data, note: data.note.trim() });
        addToast({ type: "success", title: "Expense updated" });
      } else {
        await addExpense({
          ...data,
          id: createId("expense"),
          note: data.note.trim(),
          createdAt: Date.now()
        });
        addToast({ type: "success", title: "Expense added" });
      }
      formModal.close();
    } catch (error) {
      addToast({ type: "error", title: "Could not save expense", message: getErrorMessage(error) });
    }
  }
  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteExpense(deleteTarget.id);
      addToast({ type: "success", title: "Expense deleted" });
      setDeleteTarget(null);
    } catch (error) {
      addToast({ type: "error", title: "Could not delete expense", message: getErrorMessage(error) });
    }
  }
  return <section>
      <PageHeader
    eyebrow="Expenses"
    title="Spending"
    description="Track payments, filter categories, and keep every transaction available offline."
    action={<Button icon={<Plus className="h-4 w-4" />} onClick={() => formModal.show()}>
            Add
          </Button>}
  />

      {loading ? <div className="grid gap-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-20" />
          <Skeleton className="h-48" />
        </div> : <div className="grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="Filtered Total" value={formatCurrency(total, { compact: true })} tone="secondary" />
            <StatCard
    label="This Month"
    value={formatCurrency(currentMonthTotal, { compact: true })}
    icon={<CalendarDays className="h-5 w-5" />}
  />
            <StatCard label="Transactions" value={String(filteredExpenses.length)} helper={`${expenses.length} stored`} />
          </div>

          <Card className="grid gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-dark-300">
              <Filter className="h-4 w-4 text-primary-300" />
              Filters
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Select
    label="Category"
    options={["All", ...EXPENSE_CATEGORIES]}
    value={categoryFilter}
    onChange={(event) => setCategoryFilter(event.target.value)}
  />
              <Input
    label="Month"
    type="month"
    value={monthFilter}
    onChange={(event) => setMonthFilter(event.target.value)}
  />
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-white">Monthly Summary</h2>
              <span className="text-xs text-dark-500">{categoryBreakdown.length} active categories</span>
            </div>
            <div className="grid grid-cols-6 items-end gap-2">
              {monthlySeries.map((item) => {
    const max = Math.max(...monthlySeries.map((entry) => entry.value), 1);
    return <div key={item.month} className="grid gap-2 text-center">
                    <div className="flex h-28 items-end rounded-xl bg-dark-950/80 p-1">
                      <div
      className="w-full rounded-lg bg-primary-400"
      style={{ height: `${Math.max(item.value / max * 100, item.value > 0 ? 8 : 0)}%` }}
    />
                    </div>
                    <span className="text-[11px] text-dark-500">{item.month}</span>
                  </div>;
  })}
            </div>
          </Card>

          <div className="grid gap-3">
            <h2 className="text-base font-bold text-white">Transaction History</h2>
            {filteredExpenses.length ? filteredExpenses.map((expense) => <ListItem
    key={expense.id}
    title={expense.category}
    subtitle={`${expense.note || "No note"} \xB7 ${expense.paymentType} \xB7 ${formatDate(expense.date)}`}
    amount={formatCurrency(expense.amount, { compact: true })}
    amountTone="negative"
    actions={<>
                      <IconButton label="Edit expense" onClick={() => formModal.show(expense)}>
                        <Edit3 className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Delete expense" tone="danger" onClick={() => setDeleteTarget(expense)}>
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </>}
  />) : <EmptyState
    title="Track your first expense today."
    description="Add food, travel, study, shopping, entertainment, or other spending."
    action={<Button onClick={() => formModal.show()}>Add Expense</Button>}
  />}
          </div>
        </div>}

      <FloatingActionButton label="Add expense" onClick={() => formModal.show()} />

      <Modal open={formModal.open} title={formModal.item ? "Edit Expense" : "Add Expense"} onClose={formModal.close}>
        <ExpenseForm initialExpense={formModal.item} onCancel={formModal.close} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmDialog
    open={Boolean(deleteTarget)}
    title="Delete Expense"
    message="This removes the transaction from IndexedDB and updates all derived balances."
    onClose={() => setDeleteTarget(null)}
    onConfirm={confirmDelete}
  />
    </section>;
}
export {
  ExpensesView
};
