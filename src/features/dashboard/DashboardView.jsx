import { Link } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  HandCoins,
  Landmark,
  Plus,
  Wallet
} from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { EmptyState } from "../../components/ui/EmptyState";
import { ListItem } from "../../components/ui/ListItem";
import { PageHeader } from "../../components/ui/PageHeader";
import { Skeleton } from "../../components/ui/Skeleton";
import { StatCard } from "../../components/ui/StatCard";
import { useBorrowingStore } from "../../store/borrowingStore";
import { useExpenseStore } from "../../store/expenseStore";
import { useInvestmentStore } from "../../store/investmentStore";
import { useWalletStore } from "../../store/walletStore";
import {
  getBorrowingSummary,
  getExpenseCategoryBreakdown,
  getInvestmentSummary,
  getMonthlyExpenseSeries,
  getRecentActivity,
  getTotalBalance,
  getTotalExpenses,
  getWalletBalances
} from "../../utils/calculations";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
const chartColors = ["#34D399", "#38BDF8", "#FBBF24", "#A78BFA", "#FB7185", "#94A3B8"];
function DashboardView() {
  const expenses = useExpenseStore((state) => state.expenses);
  const expenseLoading = useExpenseStore((state) => state.loading);
  const borrowings = useBorrowingStore((state) => state.borrowings);
  const borrowingLoading = useBorrowingStore((state) => state.loading);
  const investments = useInvestmentStore((state) => state.investments);
  const investmentLoading = useInvestmentStore((state) => state.loading);
  const wallet = useWalletStore((state) => state.wallet);
  const walletLoading = useWalletStore((state) => state.loading);
  const loading = expenseLoading || borrowingLoading || investmentLoading || walletLoading;
  const totalExpenses = getTotalExpenses(expenses);
  const borrowingSummary = getBorrowingSummary(borrowings);
  const investmentSummary = getInvestmentSummary(investments);
  const walletSummary = getWalletBalances(wallet, expenses);
  const totalBalance = getTotalBalance({ expenses, wallet, borrowings, investments });
  const recentActivity = getRecentActivity({ expenses, wallet, borrowings, investments });
  const monthlySeries = getMonthlyExpenseSeries(expenses);
  const categoryBreakdown = getExpenseCategoryBreakdown(expenses);
  return <section>
      <PageHeader
    eyebrow="MintLedger"
    title="Dashboard"
    description="A private, offline-first view of your money across spending, assets, liabilities, and wallet."
  />

      {loading ? <div className="grid gap-3">
          <Skeleton className="h-40" />
          <Skeleton className="h-28" />
          <Skeleton className="h-72" />
        </div> : <div className="grid gap-4">
          <Card className="overflow-hidden bg-gradient-to-br from-dark-900 to-dark-950">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-dark-400">Total Balance</p>
                <p className="mt-2 break-words text-4xl font-bold text-white sm:text-5xl">
                  {formatCurrency(totalBalance, { compact: true })}
                </p>
                <p className="mt-2 text-sm text-dark-400">
                  {formatCurrency(walletSummary.total, { compact: true })} liquid ·{" "}
                  {formatCurrency(investmentSummary.current, { compact: true })} portfolio
                </p>
              </div>
              <div className="rounded-2xl bg-primary-400/10 p-3 text-primary-300">
                <Wallet className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <QuickAction to="/expenses?action=add" icon={<CreditCard className="h-4 w-4" />} label="Expense" />
              <QuickAction to="/borrowings" icon={<HandCoins className="h-4 w-4" />} label="Borrowing" />
              <QuickAction to="/investments" icon={<BarChart3 className="h-4 w-4" />} label="Invest" />
              <QuickAction to="/wallet" icon={<Landmark className="h-4 w-4" />} label="Wallet" />
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Expenses" value={formatCurrency(totalExpenses, { compact: true })} tone="secondary" icon={<ArrowDownLeft className="h-5 w-5" />} />
            <StatCard label="Investments" value={formatCurrency(investmentSummary.current, { compact: true })} tone="primary" icon={<ArrowUpRight className="h-5 w-5" />} />
            <StatCard label="To Receive" value={formatCurrency(borrowingSummary.toReceive, { compact: true })} tone="primary" />
            <StatCard label="To Pay" value={formatCurrency(borrowingSummary.toPay, { compact: true })} tone="secondary" />
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Card>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-white">Monthly Overview</h2>
                <span className="text-xs text-dark-500">Last 6 months</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlySeries}>
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={38} />
                    <Tooltip
    formatter={(value) => formatCurrency(Number(value), { compact: true })}
    cursor={{ fill: "rgba(255,255,255,0.04)" }}
    contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
  />
                    <Bar dataKey="value" radius={[10, 10, 4, 4]} fill="#34D399" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-white">Category Analytics</h2>
                <span className="text-xs text-dark-500">{categoryBreakdown.length} categories</span>
              </div>
              {categoryBreakdown.length ? <>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={categoryBreakdown} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={3}>
                          {categoryBreakdown.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
                        </Pie>
                        <Tooltip
    formatter={(value) => formatCurrency(Number(value), { compact: true })}
    contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
  />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid gap-2">
                    {categoryBreakdown.slice(0, 4).map((item, index) => <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                        <span className="flex items-center gap-2 text-dark-300">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
                          {item.name}
                        </span>
                        <span className="font-semibold text-white">{formatCurrency(item.value, { compact: true })}</span>
                      </div>)}
                  </div>
                </> : <EmptyState title="No category data." description="Track your first expense today." />}
            </Card>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-white">Recent Transactions</h2>
            </div>
            {recentActivity.length ? recentActivity.map((item) => <ListItem
    key={`${item.kind}_${item.id}`}
    title={item.title}
    subtitle={`${item.subtitle} \xB7 ${formatDate(item.date)}`}
    amount={formatCurrency(item.amount, { compact: true })}
    amountTone={item.amount >= 0 ? "positive" : "negative"}
  />) : <EmptyState
    title="Your ledger is empty."
    description="Add a wallet balance or expense to start."
    action={<Link to="/wallet">
                    <Button icon={<Plus className="h-4 w-4" />}>Add Money</Button>
                  </Link>}
  />}
          </div>
        </div>}
    </section>;
}
function QuickAction({ to, icon, label }) {
  return <Link
    to={to}
    className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-sm font-semibold text-dark-200 transition hover:bg-white/10"
  >
      {icon}
      {label}
    </Link>;
}
export {
  DashboardView
};
