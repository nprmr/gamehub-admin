import * as React from "react";
import {
    Box,
    Paper,
    Typography,
    Button,
    Chip,
    Stack,
    IconButton,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Tooltip,
    Divider,
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import {
    getAdminCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../api/categories";
import CategoryDialog from "../shared/CategoryDialog.jsx";

export default function Categories() {
    const [rows, setRows] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [editRow, setEditRow] = React.useState(null);

    const load = React.useCallback(async () => {
        setLoading(true);
        const data = await getAdminCategories();
        setRows(data);
        setLoading(false);
    }, []);

    React.useEffect(() => {
        load();
    }, [load]);

    const onCreate = () => {
        setEditRow(null);
        setDialogOpen(true);
    };
    const onEdit = (row) => {
        setEditRow(row);
        setDialogOpen(true);
    };

    const onDelete = async (row) => {
        if (!confirm(`Удалить категорию "${row.title}"?`)) return;
        await deleteCategory(row.title);
        load();
    };

    const onSave = async (payload) => {
        if (editRow?.title) {
            await updateCategory(editRow.title, payload);
        } else {
            await createCategory(payload);
        }
        setDialogOpen(false);
        load();
    };

    return (
        <Box>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={2}
            >
                <Typography variant="h5">Категории — «Я никогда не»</Typography>
                <Button variant="contained" startIcon={<Add />} onClick={onCreate}>
                    Создать категорию
                </Button>
            </Stack>

            <Paper sx={{ overflow: "hidden" }}>
                <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="body2" color="text.secondary">
                        Всего: {rows.length} {loading ? "(загрузка...)" : ""}
                    </Typography>
                </Box>
                <Divider />
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Название</TableCell>
                            <TableCell>Вопросов</TableCell>
                            <TableCell>Rive</TableCell>
                            <TableCell>Флаги</TableCell>
                            <TableCell align="right">Действия</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((r) => (
                            <TableRow key={r.title}>
                                <TableCell>{r.title}</TableCell>
                                <TableCell>{r.questions?.length ?? 0}</TableCell>
                                <TableCell>
                                    <Typography
                                        variant="body2"
                                        noWrap
                                        sx={{ maxWidth: 280 }}
                                    >
                                        {r.riveFile}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Stack direction="row" spacing={1}>
                                        {r.locked ? (
                                            <Chip size="small" color="default" label="locked" />
                                        ) : null}
                                        {r.adult ? (
                                            <Chip size="small" color="warning" label="18+" />
                                        ) : null}
                                    </Stack>
                                </TableCell>
                                <TableCell align="right">
                                    <Tooltip title="Редактировать">
                                        <IconButton onClick={() => onEdit(r)}>
                                            <Edit />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Удалить">
                                        <IconButton onClick={() => onDelete(r)}>
                                            <Delete />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>

            <CategoryDialog
                open={dialogOpen}
                initialData={editRow}
                onClose={() => setDialogOpen(false)}
                onSave={onSave}
                onDelete={async (title) => {
                    await deleteCategory(title);
                    setDialogOpen(false);
                    load();
                }}
            />
        </Box>
    );
}
