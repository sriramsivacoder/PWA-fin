import { useState } from "react";
import { Edit3, PieChart as PieChartIcon, Plus, TrendingDown, TrendingUp, Trash2 } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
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
import { useInvestmentStore } from "../../store/investmentStore";
import { useToastStore } from "../../store/toastStore";
import { getInvestmentAllocation, getInvestmentSummary } from "../../utils/calculations";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import { getErrorMessage } from "../../utils/errors";
import { createId } from "../../utils/id";
import { InvestmentForm } from "./InvestmentForm";
const chartColors = ["#34D399", "#38BDF8", "#FBBF24", "#A78BFA", "#FB7185", "#94A3B8"];
function InvestmentsView() {
  const formModal = useModal();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const investments = useInvestmentStore((state) => state.investments);
  const loading = useInvestmentStore((state) => state.loading);
  const addInvestment = useInvestmentStore((state) => state.addInvestment);
  const updateInvestment = useInvestmentStore((state) => state.updateInvestment);
  const deleteInvestment = useInvestmentStore((state) => state.deleteInvestment);
  const addToast = useToastStore((state) => state.addToast);
  const summary = getInvestmentSummary(investments);
  const allocation = getInvestmentAllocation(investments);
  const isProfit = summary.profitLoss >= 0;
  async function handleSubmit(data) {
    try {
      if (formModal.item) {
        await updateInvestment(formModal.item.id, { ...data, platform: data.platform.trim() });
        addToast({ type: "success", title: "Investment updated" });
      } else {
        await addInvestment({
          ...data,
          id: createId("investment"),
          platform: data.platform.trim(),
          createdAt: Date.now()
        });
        addToast({ type: "success", title: "Investment added" });
      }
      formModal.close();
    } catch (error) {
      addToast({ type: "error", title: "Could not save investment", message: getErrorMessage(error) });
    }
  }
  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteInvestment(deleteTarget.id);
      addToast({ type: "success", title: "Investment deleted" });
      setDeleteTarget(null);
    } catch (error) {
      addToast({ type: "error", title: "Could not delete investment", message: getErrorMessage(error) });
    }
  }
  return <section>
      <PageHeader
    eyebrow="Investments"
    title="Portfolio"
    description="Track manual investment entries, current value, and profit or loss offline."
    action={<Button icon={<Plus className="h-4 w-4" />} onClick={() => formModal.show()}>
            Add
          </Button>}
  />

      {loading ? <div className="grid gap-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-72" />
        </div> : <div className="grid gap-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="Invested" value={formatCurrency(summary.invested, { compact: true })} />
            <StatCard label="Current Value" value={formatCurrency(summary.current, { compact: true })} tone="primary" />
            <StatCard
    label={isProfit ? "Profit" : "Loss"}
    value={formatCurrency(summary.profitLoss, { compact: true })}
    helper={`${summary.profitLossPercent.toFixed(1)}%`}
    icon={isProfit ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
    tone={isProfit ? "primary" : "secondary"}
  />
          </div>

          <Card>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-white">Allocation</h2>
              <PieChartIcon className="h-5 w-5 text-primary-300" />
            </div>
            {allocation.length ? <div className="grid gap-4 md:grid-cols-[240px_1fr]">
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={allocation} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86} paddingAngle={3}>
                        {allocation.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
                      </Pie>
                      <Tooltip
    formatter={(value) => formatCurrency(Number(value), { compact: true })}
    contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
  />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid content-center gap-2">
                  {allocation.map((item, index) => <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2 text-dark-300">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="font-semibold text-white">{formatCurrency(item.value, { compact: true })}</span>
                    </div>)}
                </div>
              </div> : <EmptyState title="No portfolio yet." description="Add your first investment manually." />}
          </Card>

          <div className="grid gap-3">
            <h2 className="text-base font-bold text-white">Holdings</h2>
            {investments.length ? investments.map((investment) => {
    const delta = investment.currentValue - investment.investedAmount;
    return <ListItem
      key={investment.id}
      title={`${investment.type} \xB7 ${investment.platform}`}
      subtitle={`${formatDate(investment.date)} \xB7 invested ${formatCurrency(investment.investedAmount, { compact: true })}`}
      amount={formatCurrency(investment.currentValue, { compact: true })}
      amountTone={delta >= 0 ? "positive" : "negative"}
      meta={<span className={delta >= 0 ? "text-xs text-primary-300" : "text-xs text-secondary-300"}>
                        {delta >= 0 ? "+" : ""}
                        {formatCurrency(delta, { compact: true })}
                      </span>}
      actions={<>
                        <IconButton label="Edit investment" onClick={() => formModal.show(investment)}>
                          <Edit3 className="h-4 w-4" />
                        </IconButton>
                        <IconButton label="Delete investment" tone="danger" onClick={() => setDeleteTarget(investment)}>
                          <Trash2 className="h-4 w-4" />
                        </IconButton>
                      </>}
    />;
  }) : <EmptyState
    title="Add your first investment."
    description="Manual entries keep portfolio tracking private and offline."
    action={<Button onClick={() => formModal.show()}>Add Investment</Button>}
  />}
          </div>
        </div>}

      <FloatingActionButton label="Add investment" onClick={() => formModal.show()} />

      <Modal open={formModal.open} title={formModal.item ? "Edit Investment" : "Add Investment"} onClose={formModal.close}>
        <InvestmentForm initialInvestment={formModal.item} onCancel={formModal.close} onSubmit={handleSubmit} />
      </Modal>

      <ConfirmDialog
    open={Boolean(deleteTarget)}
    title="Delete Investment"
    message="This removes the holding and recalculates portfolio totals."
    onClose={() => setDeleteTarget(null)}
    onConfirm={confirmDelete}
  />
    </section>;
}
export {
  InvestmentsView
};
