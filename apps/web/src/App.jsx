// Purpose: Main screen that fetches todos, renders list, handles CRUD.
// Why: Simple stateful container; "optimistic" feel by updating UI soon after actions.

import { useEffect, useState } from "react";
import "./styles.css";
import {
    listTodos,
    createTodo,
    updateTodo,
    toggleDone,
    deleteTodo
} from "./api";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

export default function App() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editing, setEditing] = useState(null);

    async function load() {
        try {
            setLoading(true);
            setError("");
            const data = await listTodos();
            setTodos(data);
        } catch (e) {
            setError(e.message);
            // Auto-clear the error after 4s
            setTimeout(() => setError(""), 4000);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function handleCreate(payload) {
        try {
            // Optimistic: add placeholder then replace with server response
            const temp = { _id: `temp-${Date.now()}`, ...payload, done: false };
            setTodos((t) => [temp, ...t]);
            const created = await createTodo(payload);
            setTodos((t) => [created, ...t.filter((x) => x._id !== temp._id)]);
        } catch (e) {
            setError(e.message);
            // Auto-clear + rollback to server truth
            setTimeout(() => setError(""), 4000);
            await load();
        }
    }

    async function handleUpdate(payload) {
        try {
            const id = editing._id;
            setEditing(null);
            // Optimistic update
            setTodos((t) => (t.map((x) => (x._id === id ? { ...x, ...payload } : x))));
            const updated = await updateTodo(id, payload);
            setTodos((t) => (t.map((x) => (x._id === id ? updated : x))));
        } catch (e) {
            setError(e.message);
            setTimeout(() => setError(""), 4000);
            await load();
        }
    }

    async function handleToggle(id) {
        try {
            setTodos((t) => (t.map((x) => (x._id === id ? { ...x, done: !x.done } : x))));
            const updated = await toggleDone(id);
            setTodos((t) => (t.map((x) => (x._id === id ? updated : x))));
        } catch (e) {
            setError(e.message);
            setTimeout(() => setError(""), 4000);
            await load();
        }
    }

    async function handleDelete(id) {
        try {
            setTodos((t) => t.filter((x) => x._id !== id));
            await deleteTodo(id);
        } catch (e) {
            setError(e.message);
            setTimeout(() => setError(""), 4000);
            await load();
        }
    }

    return (
        <div className="container">
            <h1>TODOs</h1>

            {/* Live region for user-friendly error messages */}
            {error ? (
                <div role="status" aria-live="polite" className="error">
                    ⚠️ {error}
                </div>
            ) : null}

            {/* If editing, reuse the same form with initial values */}
            <TodoForm
                onSubmit={editing ? handleUpdate : handleCreate}
                initial={editing}
            />

            {loading ? (
                <div role="status" aria-live="polite">Loading…</div>
            ) : (
                <div className="list">
                    {todos.length === 0 ? (
                        <div className="muted">No todos yet. Add one above 👆</div>
                    ) : (
                        todos.map((todo) => (
                            <TodoItem
                                key={todo._id}
                                todo={todo}
                                onToggle={handleToggle}
                                onDelete={handleDelete}
                                onEdit={setEditing}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
