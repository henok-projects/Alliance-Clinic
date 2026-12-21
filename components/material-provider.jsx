"use client";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: { main: "#183b84", dark: "#0b1d52", light: "#e8edf9", contrastText: "#ffffff" },
    secondary: { main: "#a7192d", dark: "#79111f", light: "#f9e8eb", contrastText: "#ffffff" },
    background: { default: "#f8f8fa", paper: "#ffffff" },
    text: { primary: "#202126", secondary: "#595b63" },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: "var(--font-sans), Arial, sans-serif",
    h1: { fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02 },
    h2: { fontFamily: "var(--font-display), Georgia, serif", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 },
    h3: { fontWeight: 800, lineHeight: 1.25 },
    h4: { fontWeight: 800, lineHeight: 1.3 },
    body1: { fontSize: "1.0625rem", lineHeight: 1.7 },
    body2: { fontSize: ".95rem", lineHeight: 1.65 },
    overline: { fontSize: ".72rem", fontWeight: 800, letterSpacing: ".1em", lineHeight: 1.4 },
    button: { fontWeight: 800, textTransform: "none", letterSpacing: "0", fontSize: ".98rem" },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 10, padding: "10px 18px" } } },
    MuiCard: { styleOverrides: { root: { boxShadow: "0 14px 35px rgba(19, 35, 60, 0.08)" } } },
  },
});

export default function MaterialProvider({ children }) {
  return <ThemeProvider theme={theme}><CssBaseline />{children}</ThemeProvider>;
}
