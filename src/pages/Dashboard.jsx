import { Link } from "react-router-dom";
import { LinearProgress, Button } from "@mui/material";
import { useFinance } from "../context/FinanceContext.jsx";
import {
  Card,
  Stat,
  PageHeader,
  PageSkeleton,
  Empty,
  ViewAll,
} from "../components/ui.jsx";
import { SpendDonut, TrendLine } from "../components/Charts.jsx";
import TransactionItem from "../components/TransactionItem.jsx";
import { inr, monthLabel } from "../utils/format.js";
export default function Dashboard() {
  const {
    loading,
    balance,
    income,
    expense,
    savings,
    catSpend,
    months,
    keys,
    transactions,
    goals,
    openForm,
  } = useFinance();
  if (loading) return <PageSkeleton />;
  const donut = Object.entries(catSpend)
    .map(([type, value]) => ({ type, value }))
    .sort((a, b) => b.value - a.value);
  const trend = keys.map((k) => ({
    month: monthLabel(k),
    value: months[k].expense,
  }));
  return (
    <div>
      <PageHeader
        title="Your money, this month"
        sub={new Date().toLocaleDateString("en-IN", {
          month: "long",
          year: "numeric",
        })}
      />
      <div className="rounded-2xl bg-ink text-white p-6 md:p-8 mb-4">
        <div className="text-white/60 text-sm">Total balance</div>
        <div className="font-display text-5xl md:text-6xl font-bold num mt-1">
          {inr(balance)}
        </div>
        <div className="text-white/60 text-sm mt-2">
          {savings >= 0
            ? `You've saved ${inr(savings)} so far this month.`
            : `You're ${inr(-savings)} over this month's income.`}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <Stat label="Income" value={inr(income)} tone="text-moss" />
        <Stat label="Expenses" value={inr(expense)} tone="text-coral" />
        <Stat label="Savings" value={inr(savings)} />
      </div>
      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card title="Where it went">
          {donut.length ? (
            <SpendDonut data={donut} />
          ) : (
            <Empty
              emoji="SPENDS"
              title="No spending yet"
              text="Add an expense to see this month's breakdown."
              action={
                <Button variant="contained" onClick={() => openForm()}>
                  Add expense
                </Button>
              }
            />
          )}
        </Card>
        <Card title="Monthly spending">
          <TrendLine data={trend} />
        </Card>
      </div>
      <div className="grid lg:grid-cols-5 gap-4">
        <Card
          className="lg:col-span-3"
          title="Recent transactions"
          action={<ViewAll to="/transactions" />}
        >
          {transactions.length ? (
            <div className="divide-y divide-black/5">
              {transactions.slice(0, 5).map((t) => (
                <TransactionItem key={t.id} t={t} compact />
              ))}
            </div>
          ) : (
            <Empty
              emoji="NOTES"
              title="Nothing here yet"
              text="Your latest activity shows up here."
            />
          )}
        </Card>
        <Card
          className="lg:col-span-2"
          title="Goals"
          action={<ViewAll to="/goals" />}
        >
          {goals.length ? (
            goals.map((g) => {
              const p = Math.min(100, (g.saved / g.target) * 100);
              return (
                <Link
                  key={g.id}
                  to="/goals"
                  className="block mb-4 no-underline text-inherit"
                >
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{g.name}</span>
                    <span className="num text-black/60">{Math.round(p)}%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={p}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Link>
              );
            })
          ) : (
            <Empty
              emoji="GOAL"
              title="No goals"
              text="Set one to start saving with purpose."
            />
          )}
        </Card>
      </div>
    </div>
  );
}
