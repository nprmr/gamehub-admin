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
import { Close } from "@mui/icons-material";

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

    // textarea как строка
    const [questionsText, setQuestionsText] = React.useState("");

    // нормализация пути к Rive
    const normalizeRivePath = React.useCallback((val) => {
        if (!val) return "/rive/fire.riv";
        let s = String(val).trim().replace(/\\/g, "/");

        // если URL — оставляем как есть
        if (/^https?:\/\//i.test(s)) return s;

        // добавить расширение .riv если нет
        if (!/\.riv$/i.test(s)) s += ".riv";

        // схлопнуть дубли /rive/
        s = s.replace(/(\/rive\/)+/gi, "/rive/");

        // если не начинается с /rive/, добавить
        if (!s.startsWith("/rive/")) {
            if (s.startsWith("/")) s = `/rive${s}`;
            else s = `/rive/${s}`;
        }

        // убрать двойные слэши
        s = s.replace(/\/{2,}/g, "/");
        return s;
    }, []);

    React.useEffect(() => {
        if (open) {
            setTitle(initialData?.title ?? "");
            setRiveFile(initialData?.riveFile ?? "/rive/fire.riv");
            setLocked(initialData?.locked ?? false);
            setAdult(initialData?.adult ?? false);
            setQuestionsText((initialData?.questions ?? []).join("\n"));
        }
    }, [open, initialData]);

    const handleSave = () => {
        const questions = questionsText
            .split("\n")
            .map((q) =>
                q
                    .trim()
                    .replace(/^\d+\.\s*/, "") // убираем "1. "
            )
            .filter(Boolean);

        const rive = normalizeRivePath(riveFile);

        onSave({ title, riveFile: rive, locked, adult, questions });
    };

    const handleDelete = () => {
        if (window.confirm(`Удалить категорию "${title}"?`)) {
            onDelete(title);
        }
    };

    // подсказка с нормализованным путём
    const rivePreview = React.useMemo(
        () => normalizeRivePath(riveFile),
        [riveFile, normalizeRivePath]
    );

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
                        onBlur={() => setRiveFile((v) => normalizeRivePath(v))}
                        helperText={`Сохранится как: ${rivePreview}`}
                        fullWidth
                    />

                    <Stack direction="row" spacing={2}>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={locked}
                                    onChange={(e) =>
                                        setLocked(e.target.checked)
                                    }
                                />
                            }
                            label="locked (платная)"
                        />
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={adult}
                                    onChange={(e) =>
                                        setAdult(e.target.checked)
                                    }
                                />
                            }
                            label="18+ (adult)"
                        />
                    </Stack>

                    {/* textarea для массового ввода */}
                    <Box>
                        <TextField
                            label="Вопросы (каждый с новой строки)"
                            value={questionsText}
                            onChange={(e) => setQuestionsText(e.target.value)}
                            fullWidth
                            multiline
                            minRows={5}
                            margin="normal"
                        />

                        {questionsText.trim() && (
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ mt: 2, flexWrap: "wrap" }}
                            >
                                {questionsText
                                    .split("\n")
                                    .map((q) =>
                                        q
                                            .trim()
                                            .replace(/^\d+\.\s*/, "")
                                    )
                                    .filter(Boolean)
                                    .map((it, i) => (
                                        <Chip
                                            key={i}
                                            label={it}
                                            deleteIcon={<Close />}
                                            sx={{ maxWidth: 280 }}
                                            onDelete={() => {
                                                const lines =
                                                    questionsText.split("\n");
                                                lines.splice(i, 1);
                                                setQuestionsText(
                                                    lines.join("\n")
                                                );
                                            }}
                                        />
                                    ))}
                            </Stack>
                        )}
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
