import { useMemo, useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useFinance } from "../context/FinanceContext.jsx";
import {
  Card,
  PageHeader,
  PageSkeleton,
  Stat,
  Empty,
} from "../components/ui.jsx";
import {
  SpendDonut,
  IncomeExpenseColumn,
  SavingsArea,
} from "../components/Charts.jsx";
import TransactionItem from "../components/TransactionItem.jsx";
import { inr, monthLabel } from "../utils/format.js";
export default function Analytics() {
  const { loading, transactions, months, keys } = useFinance();
  const [range, setRange] = useState(6);
  const ks = keys.slice(-range);
  const d = useMemo(() => {
    const set = new Set(ks);
    const ex = transactions.filter(
      (t) => t.type === "expense" && set.has(t.date.slice(0, 7)),
    );
    const cat = {};
    ex.forEach((t) => (cat[t.category] = (cat[t.category] || 0) + t.amount));
    return {
      donut: Object.entries(cat)
        .map(([type, value]) => ({ type, value }))
        .sort((a, b) => b.value - a.value),
      top: [...ex].sort((a, b) => b.amount - a.amount).slice(0, 5),
      cols: ks.flatMap((k) => [
        { month: monthLabel(k), type: "Income", value: months[k].income },
        { month: monthLabel(k), type: "Expenses", value: months[k].expense },
      ]),
      sav: ks.map((k) => ({
        month: monthLabel(k),
        value: months[k].income - months[k].expense,
      })),
    };
  }, [transactions, months, keys, range]);
  if (loading) return <PageSkeleton />;
  if (!transactions.length)
    return (
      <div>
        <PageHeader title="Analytics" />
        <Card>
          <Empty
            emoji="GRAPHS"
            title="Nothing to analyse"
            text="Add some transactions and charts will appear here."
          />
        </Card>
      </div>
    );
  const inc = ks.reduce((a, k) => a + months[k].income, 0),
    exp = ks.reduce((a, k) => a + months[k].expense, 0);
  return (
    <div>
      <PageHeader
        title="Analytics"
        sub="Spot where your money goes and how your savings are moving."
      >
        <ToggleButtonGroup
          size="small"
          exclusive
          value={range}
          onChange={(_, v) => v && setRange(v)}
        >
          <ToggleButton value={3}>3 months</ToggleButton>
          <ToggleButton value={6}>6 months</ToggleButton>
        </ToggleButtonGroup>
      </PageHeader>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <Stat label="Total income" value={inr(inc)} tone="text-moss" />
        <Stat label="Total expenses" value={inr(exp)} tone="text-coral" />
        <Stat
          label="Savings rate"
          value={inc ? `${Math.round(((inc - exp) / inc) * 100)}%` : "—"}
        />
      </div>
      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card title="Income vs expenses">
          <IncomeExpenseColumn data={d.cols} />
        </Card>
        <Card title="Savings trend">
          <SavingsArea data={d.sav} />
        </Card>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Spending by category">
          {d.donut.length ? (
            <SpendDonut data={d.donut} height={300} />
          ) : (
            <Empty
              emoji="🌱"
              title="No expenses"
              text="Nothing spent in this period."
            />
          )}
        </Card>
        <Card title="Largest expenses">
          <div className="divide-y divide-black/5">
            {d.top.map((t) => (
              <TransactionItem key={t.id} t={t} compact />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
