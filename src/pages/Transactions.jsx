import { useMemo, useState } from "react";
import {
  TextField,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import {
  Search,
  Edit,
  Delete,
  ViewList,
  ViewAgenda,
} from "@mui/icons-material";
import { useFinance } from "../context/FinanceContext.jsx";
import { Card, PageHeader, PageSkeleton, Empty } from "../components/ui.jsx";
import TransactionItem, {
  Amount,
  Dot,
} from "../components/TransactionItem.jsx";
import { CATEGORIES } from "../data/mock.js";
import { fmtDate, inr } from "../utils/format.js";
const SORTS = {
  "date-desc": (a, b) => b.date.localeCompare(a.date),
  "date-asc": (a, b) => a.date.localeCompare(b.date),
  "amt-desc": (a, b) => b.amount - a.amount,
  "amt-asc": (a, b) => a.amount - b.amount,
};
export default function Transactions() {
  const { loading, transactions, openForm, dispatch, notify } = useFinance();
  const wide = useMediaQuery("(min-width:768px)");
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [view, setView] = useState("table");
  const [del, setDel] = useState(null);
  const rows = useMemo(
    () =>
      transactions
        .filter(
          (t) =>
            (type === "all" || t.type === type) &&
            (cat === "all" || t.category === cat) &&
            `${t.name} ${t.notes} ${t.category}`
              .toLowerCase()
              .includes(q.toLowerCase()),
        )
        .sort(SORTS[sort]),
    [transactions, q, type, cat, sort],
  );
  const net = rows.reduce(
    (a, t) => a + (t.type === "income" ? t.amount : -t.amount),
    0,
  );
  const reset = () => {
    setQ("");
    setType("all");
    setCat("all");
  };
  const confirmDel = () => {
    dispatch({ type: "tx/delete", p: del.id });
    notify(`Deleted “${del.name}”`);
    setDel(null);
  };
  if (loading) return <PageSkeleton />;
  const table = wide && view === "table";
  return (
    <div>
      <PageHeader
        title="Transactions"
        sub={`${rows.length} shown · net ${inr(net)}`}
      >
        <Button variant="contained" onClick={() => openForm()}>
          Add transaction
        </Button>
      </PageHeader>
      <Card className="mb-4">
        <div className="flex flex-wrap gap-3 items-center">
          <TextField
            size="small"
            placeholder="Search name, note or category"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 min-w-[200px]"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          <ToggleButtonGroup
            size="small"
            exclusive
            value={type}
            onChange={(_, v) => v && setType(v)}
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="income">Income</ToggleButton>
            <ToggleButton value="expense">Expenses</ToggleButton>
          </ToggleButtonGroup>
          <TextField
            select
            size="small"
            label="Category"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            sx={{ minWidth: 130 }}
          >
            <MenuItem value="all">All</MenuItem>
            {Object.keys(CATEGORIES).map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            size="small"
            label="Sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="date-desc">Newest first</MenuItem>
            <MenuItem value="date-asc">Oldest first</MenuItem>
            <MenuItem value="amt-desc">Highest amount</MenuItem>
            <MenuItem value="amt-asc">Lowest amount</MenuItem>
          </TextField>
          {wide && (
            <ToggleButtonGroup
              size="small"
              exclusive
              value={view}
              onChange={(_, v) => v && setView(v)}
            >
              <ToggleButton value="table" aria-label="Table">
                <ViewList />
              </ToggleButton>
              <ToggleButton value="list" aria-label="Cards">
                <ViewAgenda />
              </ToggleButton>
            </ToggleButtonGroup>
          )}
        </div>
      </Card>
      <Card>
        {!transactions.length ? (
          <Empty
            emoji="🧾"
            title="No transactions yet"
            text="Press N or tap Add to log your first one."
            action={
              <Button variant="contained" onClick={() => openForm()}>
                Add transaction
              </Button>
            }
          />
        ) : !rows.length ? (
          <Empty
            emoji="FILTERS"
            title="No matches"
            text="Nothing fits those filters. Try a different search."
            action={<Button onClick={reset}>Clear filters</Button>}
          />
        ) : table ? (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Payment</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((t) => (
                <TableRow key={t.id} hover>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dot c={t.category} />
                      <div>
                        <div className="font-medium">{t.name}</div>
                        {t.notes && (
                          <div className="text-xs text-black/50">{t.notes}</div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{t.category}</TableCell>
                  <TableCell>{fmtDate(t.date)}</TableCell>
                  <TableCell>{t.method}</TableCell>
                  <TableCell align="right">
                    <Amount t={t} />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <IconButton
                      size="small"
                      aria-label={`Edit ${t.name}`}
                      onClick={() => openForm(t)}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      aria-label={`Delete ${t.name}`}
                      onClick={() => setDel(t)}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="divide-y divide-black/5">
            {rows.map((t) => (
              <TransactionItem
                key={t.id}
                t={t}
                onEdit={openForm}
                onDelete={setDel}
              />
            ))}
          </div>
        )}
      </Card>
      <Dialog open={!!del} onClose={() => setDel(null)}>
        <DialogTitle>Delete this transaction?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            “{del?.name}” ({del && inr(del.amount)}) will be removed from your
            totals.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDel(null)}>Keep it</Button>
          <Button color="error" variant="contained" onClick={confirmDel}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
