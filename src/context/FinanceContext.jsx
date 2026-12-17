import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { makeTransactions, makeGoals } from "../data/mock.js";
import { monthKey } from "../utils/format.js";
const Ctx = createContext();
export const useFinance = () => useContext(Ctx);
const reducer = (s, { type, p }) => {
  switch (type) {
    case "tx/add":
      return { ...s, transactions: [p, ...s.transactions] };
    case "tx/update":
      return {
        ...s,
        transactions: s.transactions.map((t) => (t.id === p.id ? p : t)),
      };
    case "tx/delete":
      return { ...s, transactions: s.transactions.filter((t) => t.id !== p) };
    case "goal/save":
      return {
        ...s,
        goals: s.goals.some((g) => g.id === p.id)
          ? s.goals.map((g) => (g.id === p.id ? p : g))
          : [...s.goals, p],
      };
    case "goal/delete":
      return { ...s, goals: s.goals.filter((g) => g.id !== p) };
    case "goal/fund":
      return {
        ...s,
        goals: s.goals.map((g) =>
          g.id === p.id ? { ...g, saved: g.saved + p.amount } : g,
        ),
      };
    default:
      return s;
  }
};
export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    transactions: makeTransactions(),
    goals: makeGoals(),
  }));
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ open: false, tx: null });
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);
  const notify = useCallback(
    (msg, severity = "success") => setToast({ msg, severity, k: Date.now() }),
    [],
  );
  const { transactions } = state;
  const derived = useMemo(() => {
    const cur = monthKey(new Date().toISOString());
    const months = {};
    const cat = {};
    transactions.forEach((t) => {
      const k = monthKey(t.date);
      months[k] ??= { income: 0, expense: 0 };
      months[k][t.type] += t.amount;
      if (t.type === "expense" && k === cur)
        cat[t.category] = (cat[t.category] || 0) + t.amount;
    });
    const keys = Object.keys(months).sort();
    const income = months[cur]?.income || 0,
      expense = months[cur]?.expense || 0;
    const balance = transactions.reduce(
      (a, t) => a + (t.type === "income" ? t.amount : -t.amount),
      0,
    );
    return {
      cur,
      months,
      keys,
      income,
      expense,
      savings: income - expense,
      balance,
      catSpend: cat,
    };
  }, [transactions]);
  const value = {
    ...state,
    ...derived,
    loading,
    dispatch,
    notify,
    toast,
    setToast,
    form,
    openForm: (tx = null) => setForm({ open: true, tx }),
    closeForm: () => setForm({ open: false, tx: null }),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
