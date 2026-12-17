import { Skeleton, Button } from "@mui/material";
import { Link } from "react-router-dom";
export const Card = ({ title, action, children, className = "" }) => (
  <section
    className={`bg-white rounded-2xl border border-black/[0.06] p-4 md:p-5 ${className}`}
  >
    {(title || action) && (
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-bold m-0">{title}</h2>
        {action}
      </div>
    )}
    {children}
  </section>
);
export const PageHeader = ({ title, sub, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
    <div>
      <h1 className="font-display text-3xl font-bold m-0">{title}</h1>
      {sub && <p className="text-black/60 m-0 mt-1">{sub}</p>}
    </div>
    {children}
  </div>
);
export const Stat = ({ label, value, tone }) => (
  <Card>
    <div className="text-sm text-black/60">{label}</div>
    <div className={`font-display text-2xl font-bold num mt-1 ${tone || ""}`}>
      {value}
    </div>
  </Card>
);
export const Empty = ({ emoji, title, text, action }) => (
  <div className="text-center py-12 px-4">
    <div className="text-5xl mb-2" aria-hidden>
      {emoji}
    </div>
    <h3 className="font-display text-lg m-0">{title}</h3>
    <p className="text-black/60 mt-1 mb-4">{text}</p>
    {action}
  </div>
);
export const PageSkeleton = () => (
  <div>
    <Skeleton width={220} height={44} />
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} variant="rounded" height={90} />
      ))}
    </div>
    <Skeleton variant="rounded" height={300} />
  </div>
);
export const ViewAll = ({ to }) => (
  <Button component={Link} to={to} size="small">
    View all
  </Button>
);
