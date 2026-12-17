import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Fab,
  Button,
  Snackbar,
  Alert,
  BottomNavigation,
  BottomNavigationAction,
  Tooltip,
} from "@mui/material";
import {
  Dashboard,
  SwapHoriz,
  InsertChart,
  Flag,
  Add,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useFinance } from "../context/FinanceContext.jsx";
import TransactionForm from "./TransactionForm.jsx";
const NAV = [
  ["/", "Overview", <Dashboard key="d" />],
  ["/transactions", "Transactions", <SwapHoriz key="t" />],
  ["/analytics", "Analytics", <InsertChart key="a" />],
  ["/goals", "Goals", <Flag key="g" />],
];
export default function Layout() {
  const { openForm, toast, setToast } = useFinance();
  const nav = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    const h = (e) => {
      if (
        e.key === "n" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) &&
        !e.target.isContentEditable
      ) {
        e.preventDefault();
        openForm();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [openForm]);
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden md:flex md:w-20 lg:w-60 shrink-0 flex-col bg-ink text-white p-3 lg:p-5 sticky top-0 h-screen">
        <div className="font-display text-2xl font-bold mb-8 px-2 text-saffron">
          ₹<span className="hidden lg:inline text-white"> paisa</span>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV.map(([to, l, i]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              title={l}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 transition-colors ${isActive ? "bg-moss text-white" : "text-white/60 hover:bg-white/10"}`
              }
            >
              {i}
              <span className="hidden lg:inline">{l}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto">
          <Tooltip title="Shortcut: N" placement="right">
            <Button
              fullWidth
              variant="contained"
              color="secondary"
              startIcon={<Add />}
              onClick={() => openForm()}
              sx={{ color: "#14231f" }}
            >
              <span className="hidden lg:inline">Add transaction</span>
            </Button>
          </Tooltip>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-4 md:p-8 pb-28 md:pb-8 max-w-6xl mx-auto w-full">
        <Outlet />
      </main>
      <div className="md:hidden fixed bottom-0 inset-x-0 z-20 border-t border-black/10">
        <BottomNavigation
          showLabels
          value={pathname}
          onChange={(_, v) => nav(v)}
        >
          {NAV.map(([to, l, i]) => (
            <BottomNavigationAction key={to} value={to} label={l} icon={i} />
          ))}
        </BottomNavigation>
      </div>
      <Fab
        color="secondary"
        aria-label="Add transaction"
        onClick={() => openForm()}
        className="md:!hidden"
        sx={{ position: "fixed", right: 16, bottom: 76, zIndex: 30 }}
      >
        <Add />
      </Fab>
      <TransactionForm />
      <Snackbar
        key={toast?.k}
        open={!!toast}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ mb: { xs: 14, md: 0 } }}
      >
        {toast ? (
          <Alert
            severity={toast.severity}
            variant="filled"
            onClose={() => setToast(null)}
          >
            {toast.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </div>
  );
}
