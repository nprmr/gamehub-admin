const API_PUBLIC = "http://localhost:4000/api/categories";
const API_ADMIN = "http://localhost:4000/api/admin/categories";

// 🔹 публичный список (для игры)
export async function getCategories() {
    const res = await fetch(API_PUBLIC);
    return res.json();
}

// 🔹 админский список (полный, с вопросами)
export async function getAdminCategories() {
    const res = await fetch(API_ADMIN);
    return res.json();
}

// 🔹 создать категорию
export async function createCategory(payload) {
    const res = await fetch(API_ADMIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

// 🔹 обновить категорию по title
export async function updateCategory(title, payload) {
    const res = await fetch(`${API_ADMIN}/${encodeURIComponent(title)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

// 🔹 удалить категорию по title
export async function deleteCategory(title) {
    const res = await fetch(`${API_ADMIN}/${encodeURIComponent(title)}`, {
        method: "DELETE",
    });
    return res.json();
}
