// Purpose: Centralize all HTTP calls in one tiny layer.
// Why: Easier to change base URL / add headers later.

const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function listTodos() {
    const res = await fetch(`${BASE}/api/todos`);
    if (!res.ok) throw new Error("Failed to fetch todos");
    return res.json();
}

export async function createTodo(payload) {
    const res = await fetch(`${BASE}/api/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to create todo");
    return res.json();
}

export async function updateTodo(id, payload) {
    const res = await fetch(`${BASE}/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to update todo");
    return res.json();
}

export async function toggleDone(id) {
    const res = await fetch(`${BASE}/api/todos/${id}/done`, { method: "PATCH" });
    if (!res.ok) throw new Error("Failed to toggle done");
    return res.json();
}

export async function deleteTodo(id) {
    const res = await fetch(`${BASE}/api/todos/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete todo");
    // 204 No Content, return nothing
}
