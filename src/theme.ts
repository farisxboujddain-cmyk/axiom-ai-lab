"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#2675ff" },
    background: { default: "#07111f", paper: "#0c1a2c" },
    text: { primary: "#e8f0ff", secondary: "#91a2ba" },
    divider: "rgba(148, 163, 184, 0.16)",
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: 18, minHeight: 42 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
  },
});

export default theme;