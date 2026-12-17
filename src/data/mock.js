import { uid } from "../utils/format.js";
export const CATEGORIES = {
  Salary: "#2f6f5a",
  Freelance: "#4f9d83",
  Rent: "#14231f",
  Groceries: "#e8a33d",
  Dining: "#d9573f",
  Transport: "#6b8fb5",
  Shopping: "#a56fb0",
  Bills: "#8a8f4a",
  Health: "#d98aa0",
  Entertainment: "#c9703a",
  Other: "#9aa5a0",
};
export const INCOME_CATS = ["Salary", "Freelance", "Other"];
export const EXPENSE_CATS = Object.keys(CATEGORIES).filter(
  (c) => !["Salary", "Freelance"].includes(c),
);
export const METHODS = ["UPI", "Card", "Cash", "Bank transfer"];
const now = new Date();
const iso = (m, d) => {
  const x = new Date(now.getFullYear(), now.getMonth() - m, d, 12);
  return x.toISOString().slice(0, 10);
};
let s = 7;
const r = (a, b) => {
  s = (s * 9301 + 49297) % 233280;
  return Math.round(a + (s / 233280) * (b - a));
};
export function makeTransactions() {
  const t = [];
  const add = (name, amount, type, category, date, method, notes = "") =>
    t.push({ id: uid(), name, amount, type, category, date, method, notes });
  for (let m = 5; m >= 0; m--) {
    add(
      "Monthly salary",
      85000,
      "income",
      "Salary",
      iso(m, 1),
      "Bank transfer",
    );
    if (m % 2 === 0)
      add(
        "Design project",
        r(12000, 25000),
        "income",
        "Freelance",
        iso(m, 12),
        "UPI",
        "Client invoice",
      );
    add("Flat rent", 22000, "expense", "Rent", iso(m, 3), "Bank transfer");
    add(
      "Electricity & internet",
      r(2200, 3400),
      "expense",
      "Bills",
      iso(m, 8),
      "UPI",
    );
    for (let i = 0; i < 3; i++)
      add(
        ["Big Bazaar", "D-Mart", "Local market"][i],
        r(900, 2600),
        "expense",
        "Groceries",
        iso(m, 5 + i * 9),
        "UPI",
      );
    add(
      "Weekend dinner",
      r(900, 2400),
      "expense",
      "Dining",
      iso(m, 14),
      "Card",
    );
    add("Zomato order", r(300, 700), "expense", "Dining", iso(m, 22), "UPI");
    add("Fuel", r(1200, 2200), "expense", "Transport", iso(m, 10), "Card");
    add(
      "Amazon order",
      r(1500, 7000),
      "expense",
      "Shopping",
      iso(m, 17),
      "Card",
    );
    add(
      "Netflix & Spotify",
      899,
      "expense",
      "Entertainment",
      iso(m, 20),
      "Card",
    );
    if (m % 3 === 0)
      add(
        "Clinic visit",
        r(600, 1800),
        "expense",
        "Health",
        iso(m, 25),
        "Cash",
      );
  }
  return t
    .filter((x) => new Date(x.date) <= now)
    .sort((a, b) => b.date.localeCompare(a.date));
}
export const makeGoals = () => [
  {
    id: uid(),
    name: "Buy a MacBook",
    target: 150000,
    saved: 62000,
    date: iso(-5, 1),
  },
  {
    id: uid(),
    name: "Goa trip",
    target: 40000,
    saved: 31000,
    date: iso(-2, 15),
  },
];
