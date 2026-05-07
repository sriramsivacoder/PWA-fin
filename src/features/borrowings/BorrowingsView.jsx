import { useMemo, useState } from "react";
import { CheckCircle2, Edit3, Plus, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { EmptyState } from "../../components/ui/EmptyState";
import { FloatingActionButton } from "../../components/ui/FloatingActionButton";
import { IconButton } from "../../components/ui/IconButton";
import { ListItem } from "../../components/ui/ListItem";
import { Modal } from "../../components/ui/Modal";
import { PageHeader } from "../../components/ui/PageHeader";
import { SegmentedControl } from "../../components/ui/SegmentedControl";
import { Skeleton } from "../../components/ui/Skeleton";
import { StatCard } from "../../components/ui/StatCard";
import { useModal } from "../../hooks/useModal";
import { useBorrowingStore } from "../../store/borrowingStore";
import { useToastStore } from "../../store/toastStore";
import { getBorrowingSummary } from "../../utils/calculations";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import { getErrorMessage } from "../../utils/errors";
import { createId } from "../../utils/id";
import { BorrowingForm } from "./BorrowingForm";
const statusFilters = ["All", "Pending", "Paid"];
function BorrowingsView() {
  const formModal = useModal();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const borrowings = useBorrowingStore((state) => state.borrowings);
  const loading = useBorrowingStore((state) => state.loading);
  const addBorrowing = useBorrowingStore((state) => state.addBorrowing);
  const updateBorrowing = useBorrowingStore((state) => state.updateBorrowing);
  const deleteBorrowing = useBorrowingStore((state) => state.deleteBorrowing);
  const addToast = useToastStore((state) => state.addToast);
  const summary = getBorrowingSummary(borrowings);
  const filteredBorrowings = useMemo(
    () => borrowings.filter((borrowing) => statusFilter === "All" || borrowing.status === statusFilter),
    [borrowings, statusFilter]
  );
  async function handleSubmit(data) {
    try {
      if (formModal.item) {
        await updateBorrowing(formModal.item.id, { ...data, person: data.person.trim() });
        addToast({ type: "success", title: "Borrowing updated" });
      } else {
        await addBorrowing({
          ...data,
          id: createId("borrowing"),
          person: data.person.trim(),
          createdAt: Date.now()
        });
        addToast({ type: "success", title: "Borrowing added" });
      }
      formModal.close();
    } catch (error) {
      addToast({ type: "error", title: "Could not save borrowing", message: getErrorMessage(error) });
    }
  }
  async function markPaid(item) {
    try {
      await updateBorrowing(item.id, { status: "Paid" });
      addToast({ type: "success", title: "Marked as paid" });
    } catch (error) {
      addToast({ type: "error", title: "Could not update status", message: getErrorMessage(error) });
    }
  }
  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteBorrowing(deleteTarget.id);
      addToast({ type: "success", title: "Borrowing deleted" });
      setDeleteTarget(null);
    } catch (error) {
      addToast({ type: "error", title: "Could not delete borrowing", message: getErrorMessage(error) });
    }
  }
  return <section>
      <PageHeader
    eyebrow="Borrowings"
    title="Money In Motion"
    description="See what you should receive, what you owe, and which dues are settled."
    action={<Button icon={<Plus className="h-4 w-4" />} onClick={() => formModal.show()}>
            Add
          </Button>}
  />

      {loading ? <div className="grid gap-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-12" />
          <Skeleton className="h-64" />
        </div> : <div className="grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="To Receive" value={formatCurrency(summary.toReceive, { compact: true })} tone="primary" />
            <StatCard label="To Pay" value={formatCurrency(summary.toPay, { compact: true })} tone="secondary" />
            <StatCard label="Settled" value={formatCurrency(summary.settled, { compact: true })} />
          </div>

          <SegmentedControl value={statusFilter} options={statusFilters} onChange={setStatusFilter} />

          <div className="grid gap-3">
            {filteredBorrowings.length ? filteredBorrowings.map((borrowing) => {
    const positive = borrowing.type === "Given";
    return <ListItem
      key={borrowing.id}
      title={positive ? `Lent to ${borrowing.person}` : `Borrowed from ${borrowing.person}`}
      subtitle={`Due ${formatDate(borrowing.dueDate)} \xB7 ${borrowing.status}`}
      amount={formatCurrency(borrowing.amount, { compact: true })}
      amountTone={positive ? "positive" : "negative"}
      meta={<span className={positive ? "text-xs text-primary-300" : "text-xs text-secondary-300"}>
                        {positive ? "Money to receive" : "Money to pay"}
                      </span>}
      actions={<>
                        {borrowing.status === "Pending" ? <IconButton label="Mark paid" tone="success" onClick={() => markPaid(borrowing)}>
                            <CheckCircle2 className="h-4 w-4" />
                          </IconButton> : null}
                        <IconButton label="Edit borrowing" onClick={() => formModal.show(borrowing)}>
                          <Edit3 className="h-4 w-4" />
                        </IconButton>
                        <IconButton label="Delete borrowing" tone="danger" onClick={() => setDeleteTarget(borrowing)}>
                          <Trash2 className="h-4 w-4" />
                        </IconButton>
                      </>}
    />;
  }) : <EmptyState
    title="No borrowings yet."
    description="Record money lent or borrowed with a due date."
    action={<Button onClick={() => formModal.show()}>Add Borrowing</Button>}
  />}
          </div>
        </div>}

      <FloatingActionButton label="Add borrowing" onClick={() => formModal.show()} />

      <Modal open={formModal.open} title={formModal.item ? "Edit Borrowing" : "Add Borrowing"} onClose={formModal.close}>
        <BorrowingForm initialBorrowing={formModal.item} onCancel={formModal.close} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmDialog
    open={Boolean(deleteTarget)}
    title="Delete Borrowing"
    message="This removes the borrowing entry and updates the dashboard summary."
    onClose={() => setDeleteTarget(null)}
    onConfirm={confirmDelete}
  />
    </section>;
}
export {
  BorrowingsView
};
