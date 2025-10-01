import * as React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    FormControlLabel,
    Switch,
    Chip,
    Box,
} from "@mui/material";
import { Add, Close } from "@mui/icons-material";

export default function CategoryDialog({
                                           open,
                                           initialData,
                                           onClose,
                                           onSave,
                                           onDelete,
                                       }) {
    const [title, setTitle] = React.useState(initialData?.title ?? "");
    const [riveFile, setRiveFile] = React.useState(
        initialData?.riveFile ?? "/rive/fire.riv"
    );
    const [locked, setLocked] = React.useState(initialData?.locked ?? false);
    const [adult, setAdult] = React.useState(initialData?.adult ?? false);
    const [questions, setQuestions] = React.useState(
        initialData?.questions ?? []
    );
    const [q, setQ] = React.useState("");

    React.useEffect(() => {
        if (open) {
            setTitle(initialData?.title ?? "");
            setRiveFile(initialData?.riveFile ?? "/rive/fire.riv");
            setLocked(initialData?.locked ?? false);
            setAdult(initialData?.adult ?? false);
            setQuestions(initialData?.questions ?? []);
            setQ("");
        }
    }, [open, initialData]);

    const addQ = () => {
        const t = q.trim();
        if (!t) return;
        setQuestions((prev) => [...prev, t]);
        setQ("");
    };

    const removeQ = (idx) =>
        setQuestions((prev) => prev.filter((_, i) => i !== idx));

    const handleSave = () =>
        onSave({ title, riveFile, locked, adult, questions });

    const handleDelete = () => {
        if (window.confirm(`Удалить категорию "${title}"?`)) {
            onDelete(title);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                {initialData ? "Редактировать категорию" : "Создать категорию"}
            </DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2} sx={{ pt: 1 }}>
                    <TextField
                        label="Название"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Путь к Rive (например /rive/fire.riv)"
                        value={riveFile}
                        onChange={(e) => setRiveFile(e.target.value)}
                        fullWidth
                    />
                    <Stack direction="row" spacing={2}>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={locked}
                                    onChange={(e) => setLocked(e.target.checked)}
                                />
                            }
                            label="locked (платная)"
                        />
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={adult}
                                    onChange={(e) => setAdult(e.target.checked)}
                                />
                            }
                            label="18+ (adult)"
                        />
                    </Stack>

                    <Box>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <TextField
                                label="Новый вопрос"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                fullWidth
                                onKeyDown={(e) => e.key === "Enter" && addQ()}
                            />
                            <Button
                                variant="contained"
                                startIcon={<Add />}
                                onClick={addQ}
                            >
                                Добавить
                            </Button>
                        </Stack>
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{ mt: 2, flexWrap: "wrap" }}
                        >
                            {questions.map((it, i) => (
                                <Chip
                                    key={i}
                                    label={it}
                                    onDelete={() => removeQ(i)}
                                    deleteIcon={<Close />}
                                    sx={{ maxWidth: 280 }}
                                />
                            ))}
                        </Stack>
                    </Box>
                </Stack>
            </DialogContent>
            <DialogActions>
                {initialData && (
                    <Button color="error" onClick={handleDelete}>
                        Удалить
                    </Button>
                )}
                <Button onClick={onClose}>Отмена</Button>
                <Button variant="contained" onClick={handleSave}>
                    Сохранить
                </Button>
            </DialogActions>
        </Dialog>
    );
}
