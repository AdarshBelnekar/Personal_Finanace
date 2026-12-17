const f = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
export const inr = (n) => f.format(n);
export const short = (n) =>
  Math.abs(n) >= 1e5
    ? `₹${(n / 1e5).toFixed(1)}L`
    : Math.abs(n) >= 1e3
      ? `₹${(n / 1e3).toFixed(0)}k`
      : `₹${n}`;
export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export const monthKey = (d) => d.slice(0, 7);
export const monthLabel = (k) =>
  new Date(k + "-01").toLocaleDateString("en-IN", { month: "short" });
export const uid = () => Math.random().toString(36).slice(2, 9);
