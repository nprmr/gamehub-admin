import * as React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Box, Button, Container } from "@mui/material";
import Categories from "./pages/Categories.jsx";

export default function App() {
    const navigate = useNavigate();

    return (
        <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 800 }}>
                        GameHub Admin
                    </Typography>
                    <Button color="primary" onClick={() => navigate("/categories")}>Категории</Button>
                </Toolbar>
            </AppBar>

            <Container sx={{ py: 4, flex: 1 }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/categories" element={<Categories />} />
                </Routes>
            </Container>
        </Box>
    );
}

function Home() {
    return (
        <Box>
            <Typography variant="h5" gutterBottom>Выбери игру</Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant="contained" component={Link} to="/categories">Я никогда не</Button>
                {/* позже добавим другие игры */}
            </Box>
        </Box>
    );
}
