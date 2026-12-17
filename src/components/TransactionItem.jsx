import { IconButton, Chip } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { CATEGORIES } from "../data/mock.js";
import { inr, fmtDate } from "../utils/format.js";
export const Amount = ({ t }) => (
  <span
    className={`num font-bold ${t.type === "income" ? "text-moss" : "text-coral"}`}
  >
    {t.type === "income" ? "+" : "−"}
    {inr(t.amount)}
  </span>
);
export const Dot = ({ c }) => (
  <span
    className="inline-block w-9 h-9 rounded-full shrink-0 grid place-items-center text-white text-sm font-bold"
    style={{ background: CATEGORIES[c] }}
  >
    {c[0]}
  </span>
);
export default function TransactionItem({ t, onEdit, onDelete, compact }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <Dot c={t.category} />
      <div className="min-w-0 flex-1">
        <div className="font-medium truncate">{t.name}</div>
        <div className="text-xs text-black/55">
          {t.category} · {fmtDate(t.date)}
          {!compact && ` · ${t.method}`}
        </div>
        {!compact && t.notes && (
          <div className="text-xs text-black/45 truncate">{t.notes}</div>
        )}
      </div>
      <Amount t={t} />
      {onEdit && (
        <div className="flex">
          <IconButton
            size="small"
            aria-label={`Edit ${t.name}`}
            onClick={() => onEdit(t)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label={`Delete ${t.name}`}
            onClick={() => onDelete(t)}
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      )}
    </div>
  );
}
