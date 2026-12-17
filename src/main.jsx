import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import App from "./App.jsx";
import { FinanceProvider } from "./context/FinanceContext.jsx";
import "./index.css";
const theme = createTheme({
  palette: {
    primary: { main: "#2f6f5a" },
    secondary: { main: "#e8a33d" },
    error: { main: "#d9573f" },
    background: { default: "#f4f5f0" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"DM Sans",sans-serif',
    h4: { fontFamily: '"Bricolage Grotesque"', fontWeight: 700 },
    h5: { fontFamily: '"Bricolage Grotesque"', fontWeight: 700 },
    h6: { fontFamily: '"Bricolage Grotesque"', fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
});
createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <FinanceProvider>
        <App />
      </FinanceProvider>
    </BrowserRouter>
  </ThemeProvider>,
);
