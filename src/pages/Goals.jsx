import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  LinearProgress,
  IconButton,
  InputAdornment,
  DialogContentText,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useFinance } from "../context/FinanceContext.jsx";
import { Card, PageHeader, PageSkeleton, Empty } from "../components/ui.jsx";
import { inr, fmtDate, uid } from "../utils/format.js";
function GoalDialog({ goal, onClose }) {
  const { dispatch, notify } = useFinance();
  const [v, setV] = useState(
    goal.id
      ? { ...goal, target: String(goal.target), saved: String(goal.saved) }
      : { name: "", target: "", saved: "0", date: "" },
  );
  const [e, setE] = useState({});
  const set = (k) => (ev) => setV((p) => ({ ...p, [k]: ev.target.value }));
  const save = (ev) => {
    ev.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Name your goal";
    if (!(Number(v.target) > 0)) x.target = "Enter a target above 0";
    if (Number(v.saved) < 0) x.saved = "Cannot be negative";
    if (!v.date) x.date = "Choose a target date";
    setE(x);
    if (Object.keys(x).length) return;
    dispatch({
      type: "goal/save",
      p: {
        ...v,
        id: goal.id || uid(),
        name: v.name.trim(),
        target: +v.target,
        saved: +v.saved,
      },
    });
    notify(goal.id ? "Goal updated" : "Goal created");
    onClose();
  };
  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      component="form"
      onSubmit={save}
      noValidate
    >
      <DialogTitle>{goal.id ? "Edit goal" : "New goal"}</DialogTitle>
      <DialogContent className="flex flex-col gap-4 !pt-2">
        <TextField
          autoFocus
          label="Goal name"
          placeholder="Buy a MacBook"
          value={v.name}
          onChange={set("name")}
          error={!!e.name}
          helperText={e.name}
        />
        <TextField
          label="Target amount"
          type="number"
          value={v.target}
          onChange={set("target")}
          error={!!e.target}
          helperText={e.target}
          InputProps={{
            startAdornment: <InputAdornment position="start">₹</InputAdornment>,
          }}
        />
        <TextField
          label="Saved so far"
          type="number"
          value={v.saved}
          onChange={set("saved")}
          error={!!e.saved}
          helperText={e.saved}
          InputProps={{
            startAdornment: <InputAdornment position="start">₹</InputAdornment>,
          }}
        />
        <TextField
          label="Target date"
          type="date"
          value={v.date}
          onChange={set("date")}
          InputLabelProps={{ shrink: true }}
          error={!!e.date}
          helperText={e.date}
        />
      </DialogContent>
      <DialogActions className="!p-4">
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained">
          {goal.id ? "Save changes" : "Create goal"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
export default function Goals() {
  const { loading, goals, dispatch, notify } = useFinance();
  const [edit, setEdit] = useState(null);
  const [fund, setFund] = useState(null);
  const [amt, setAmt] = useState("");
  const [del, setDel] = useState(null);
  if (loading) return <PageSkeleton />;
  const addFunds = () => {
    const n = Number(amt);
    if (!(n > 0)) return;
    dispatch({ type: "goal/fund", p: { id: fund.id, amount: n } });
    notify(`Added ${inr(n)} to ${fund.name}`);
    setFund(null);
    setAmt("");
  };
  return (
    <div>
      <PageHeader title="Goals" sub="Save toward things that matter.">
        <Button variant="contained" onClick={() => setEdit({})}>
          New goal
        </Button>
      </PageHeader>
      {!goals.length ? (
        <Card>
          <Empty
            emoji="GOALS"
            title="No goals yet"
            text="Try “Buy a MacBook — ₹1,50,000” and add to it as you save."
            action={
              <Button variant="contained" onClick={() => setEdit({})}>
                Create your first goal
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {goals.map((g) => {
            const p = Math.min(100, (g.saved / g.target) * 100),
              left = Math.max(0, g.target - g.saved);
            const days = Math.ceil((new Date(g.date) - new Date()) / 864e5);
            return (
              <Card key={g.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-xl m-0">{g.name}</h3>
                    <div className="text-sm text-black/60">
                      {left === 0 ? "Goal reached 🎉" : `${inr(left)} to go`} ·
                      by {fmtDate(g.date)}
                      {left > 0 && days > 0 ? ` (${days} days)` : ""}
                    </div>
                  </div>
                  <div>
                    <IconButton
                      size="small"
                      aria-label="Edit goal"
                      onClick={() => setEdit(g)}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      aria-label="Delete goal"
                      onClick={() => setDel(g)}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </div>
                </div>
                <div className="flex items-baseline justify-between mt-4 mb-1">
                  <span className="font-display text-2xl num">
                    {inr(g.saved)}
                  </span>
                  <span className="text-sm text-black/60 num">
                    of {inr(g.target)}
                  </span>
                </div>
                <LinearProgress
                  variant="determinate"
                  value={p}
                  color={p >= 100 ? "secondary" : "primary"}
                  sx={{ height: 10, borderRadius: 5 }}
                  aria-label={`${g.name} progress`}
                />
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm font-medium num">
                    {Math.round(p)}% saved
                  </span>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => setFund(g)}
                  >
                    Add money
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
      {edit && <GoalDialog goal={edit} onClose={() => setEdit(null)} />}
      <Dialog
        open={!!fund}
        onClose={() => setFund(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Add to {fund?.name}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            type="number"
            label="Amount"
            value={amt}
            onChange={(e) => setAmt(e.target.value)}
            sx={{ mt: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">₹</InputAdornment>
              ),
            }}
          />
        </DialogContent>
        <DialogActions className="!p-4">
          <Button onClick={() => setFund(null)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!(Number(amt) > 0)}
            onClick={addFunds}
          >
            Add money
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={!!del} onClose={() => setDel(null)}>
        <DialogTitle>Delete “{del?.name}”?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your progress on this goal will be lost.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDel(null)}>Keep it</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              dispatch({ type: "goal/delete", p: del.id });
              notify("Goal deleted");
              setDel(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
