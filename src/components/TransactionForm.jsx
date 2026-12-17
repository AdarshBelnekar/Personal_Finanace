import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  MenuItem,
  InputAdornment,
} from "@mui/material";
import { useFinance } from "../context/FinanceContext.jsx";
import { EXPENSE_CATS, INCOME_CATS, METHODS } from "../data/mock.js";
import { uid } from "../utils/format.js";
const blank = () => ({
  name: "",
  amount: "",
  type: "expense",
  category: "Groceries",
  date: new Date().toISOString().slice(0, 10),
  method: "UPI",
  notes: "",
});
export default function TransactionForm() {
  const { form, closeForm, dispatch, notify } = useFinance();
  const [v, setV] = useState(blank());
  const [err, setErr] = useState({});
  useEffect(() => {
    if (form.open) {
      setV(form.tx ? { ...form.tx, amount: String(form.tx.amount) } : blank());
      setErr({});
    }
  }, [form]);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const cats = v.type === "income" ? INCOME_CATS : EXPENSE_CATS;
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Give this transaction a name";
    if (!(Number(v.amount) > 0)) x.amount = "Enter an amount greater than 0";
    if (!v.date || new Date(v.date) > new Date())
      x.date = "Pick a date that is today or earlier";
    setErr(x);
    if (Object.keys(x).length) return;
    const tx = {
      ...v,
      name: v.name.trim(),
      amount: Number(v.amount),
      id: form.tx?.id || uid(),
    };
    dispatch({ type: form.tx ? "tx/update" : "tx/add", p: tx });
    notify(form.tx ? "Changes saved" : "Transaction added");
    closeForm();
  };
  return (
    <Dialog
      open={form.open}
      onClose={closeForm}
      fullWidth
      maxWidth="xs"
      component="form"
      onSubmit={submit}
      noValidate
    >
      <DialogTitle>
        {form.tx ? "Edit transaction" : "Add transaction"}
      </DialogTitle>
      <DialogContent className="flex flex-col gap-4 !pt-2">
        <ToggleButtonGroup
          exclusive
          fullWidth
          value={v.type}
          onChange={(_, t) =>
            t &&
            setV((p) => ({
              ...p,
              type: t,
              category: t === "income" ? "Salary" : "Groceries",
            }))
          }
        >
          <ToggleButton value="expense">Expense</ToggleButton>
          <ToggleButton value="income">Income</ToggleButton>
        </ToggleButtonGroup>
        <TextField
          autoFocus
          label="Name"
          value={v.name}
          onChange={set("name")}
          error={!!err.name}
          helperText={err.name}
        />
        <TextField
          label="Amount"
          type="number"
          value={v.amount}
          onChange={set("amount")}
          error={!!err.amount}
          helperText={err.amount}
          InputProps={{
            startAdornment: <InputAdornment position="start">₹</InputAdornment>,
          }}
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField
            select
            label="Category"
            value={v.category}
            onChange={set("category")}
          >
            {cats.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Payment"
            value={v.method}
            onChange={set("method")}
          >
            {METHODS.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
        </div>
        <TextField
          label="Date"
          type="date"
          value={v.date}
          onChange={set("date")}
          InputLabelProps={{ shrink: true }}
          error={!!err.date}
          helperText={err.date}
        />
        <TextField
          label="Notes (optional)"
          multiline
          minRows={2}
          value={v.notes}
          onChange={set("notes")}
        />
      </DialogContent>
      <DialogActions className="!p-4">
        <Button onClick={closeForm}>Cancel</Button>
        <Button type="submit" variant="contained">
          {form.tx ? "Save changes" : "Add transaction"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
