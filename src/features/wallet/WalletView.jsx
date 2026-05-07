import { useState } from "react";
import { Banknote, CreditCard, Edit3, Landmark, Plus, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { EmptyState } from "../../components/ui/EmptyState";
import { FloatingActionButton } from "../../components/ui/FloatingActionButton";
import { IconButton } from "../../components/ui/IconButton";
import { ListItem } from "../../components/ui/ListItem";
import { Modal } from "../../components/ui/Modal";
import { PageHeader } from "../../components/ui/PageHeader";
import { Skeleton } from "../../components/ui/Skeleton";
import { StatCard } from "../../components/ui/StatCard";
import { useModal } from "../../hooks/useModal";
import { useExpenseStore } from "../../store/expenseStore";
import { useToastStore } from "../../store/toastStore";
import { useWalletStore } from "../../store/walletStore";
import { getWalletBalances } from "../../utils/calculations";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import { getErrorMessage } from "../../utils/errors";
import { createId } from "../../utils/id";
import { WalletForm } from "./WalletForm";
const accountIcons = {
  Cash: Banknote,
  Bank: Landmark,
  UPI: CreditCard
};
function WalletView() {
  const formModal = useModal();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const wallet = useWalletStore((state) => state.wallet);
  const loading = useWalletStore((state) => state.loading);
  const addWalletTransaction = useWalletStore((state) => state.addWalletTransaction);
  const updateWalletTransaction = useWalletStore((state) => state.updateWalletTransaction);
  const deleteWalletTransaction = useWalletStore((state) => state.deleteWalletTransaction);
  const expenses = useExpenseStore((state) => state.expenses);
  const addToast = useToastStore((state) => state.addToast);
  const balances = getWalletBalances(wallet, expenses);
  async function handleSubmit(data) {
    try {
      if (formModal.item) {
        await updateWalletTransaction(formModal.item.id, { ...data, note: data.note.trim() });
        addToast({ type: "success", title: "Wallet updated" });
      } else {
        await addWalletTransaction({
          ...data,
          id: createId("wallet"),
          note: data.note.trim(),
          createdAt: Date.now()
        });
        addToast({ type: "success", title: "Wallet movement added" });
      }
      formModal.close();
    } catch (error) {
      addToast({ type: "error", title: "Could not save wallet movement", message: getErrorMessage(error) });
    }
  }
  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteWalletTransaction(deleteTarget.id);
      addToast({ type: "success", title: "Wallet movement deleted" });
      setDeleteTarget(null);
    } catch (error) {
      addToast({ type: "error", title: "Could not delete wallet movement", message: getErrorMessage(error) });
    }
  }
  return <section>
      <PageHeader
    eyebrow="In-Hand Money"
    title="Wallet"
    description="Manage cash, bank, and UPI movements with balances calculated from transactions."
    action={<Button icon={<Plus className="h-4 w-4" />} onClick={() => formModal.show()}>
            Add
          </Button>}
  />

      {loading ? <div className="grid gap-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-64" />
        </div> : <div className="grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <StatCard label="Total" value={formatCurrency(balances.total, { compact: true })} tone="primary" />
            {balances.accounts.map((item) => {
    const Icon = accountIcons[item.account];
    return <StatCard
      key={item.account}
      label={item.account}
      value={formatCurrency(item.balance, { compact: true })}
      icon={<Icon className="h-5 w-5" />}
      tone={item.balance >= 0 ? "dark" : "secondary"}
    />;
  })}
          </div>

          <div className="grid gap-3">
            <h2 className="text-base font-bold text-white">Movements</h2>
            {wallet.length ? wallet.map((transaction) => <ListItem
    key={transaction.id}
    title={`${transaction.account} ${transaction.type}`}
    subtitle={`${transaction.note || "No note"} \xB7 ${formatDate(transaction.date)}`}
    amount={formatCurrency(transaction.amount, { compact: true })}
    amountTone={transaction.type === "Credit" ? "positive" : "negative"}
    actions={<>
                      <IconButton label="Edit wallet movement" onClick={() => formModal.show(transaction)}>
                        <Edit3 className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Delete wallet movement" tone="danger" onClick={() => setDeleteTarget(transaction)}>
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </>}
  />) : <EmptyState
    title="Add in-hand money."
    description="Start with a cash, bank, or UPI credit entry."
    action={<Button onClick={() => formModal.show()}>Add Money</Button>}
  />}
          </div>
        </div>}

      <FloatingActionButton label="Add wallet movement" onClick={() => formModal.show()} />

      <Modal open={formModal.open} title={formModal.item ? "Edit Wallet Movement" : "Add Wallet Movement"} onClose={formModal.close}>
        <WalletForm initialTransaction={formModal.item} onCancel={formModal.close} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmDialog
    open={Boolean(deleteTarget)}
    title="Delete Wallet Movement"
    message="This removes the entry and recalculates cash, bank, and UPI balances."
    onClose={() => setDeleteTarget(null)}
    onConfirm={confirmDelete}
  />
    </section>;
}
export {
  WalletView
};
