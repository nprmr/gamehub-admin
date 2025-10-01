import { createTheme } from "@mui/material/styles";

export default createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#7C5CFF" },
        secondary: { main: "#2FD180" },
        background: { default: "#0F1014", paper: "#151823" },
    },
    shape: { borderRadius: 16 },
    typography: {
        fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial",
        h5: { fontWeight: 700 },
    },
    components: {
        MuiButton: { styleOverrides: { root: { textTransform: "none", borderRadius: 14 } } },
        MuiPaper:  { styleOverrides: { root: { borderRadius: 18 } } },
    }
});