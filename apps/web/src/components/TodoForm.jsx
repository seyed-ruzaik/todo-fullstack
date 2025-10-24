// Purpose: Controlled form to add/edit todos.
// Why: Reusable in case you later support inline edit.

import { useState, useEffect } from "react";

export default function TodoForm({ onSubmit, initial }) {
    const [title, setTitle] = useState(initial?.title || "");
    const [description, setDescription] = useState(initial?.description || "");
    const isEdit = Boolean(initial?._id);

    // If initial changes (when editing), update local state
    useEffect(() => {
        setTitle(initial?.title || "");
        setDescription(initial?.description || "");
    }, [initial]);

    function handleSubmit(e) {
        e.preventDefault();
        // Minimal validation per spec (title required)
        if (!title.trim()) {
            alert("Title is required");
            return;
        }
        if (title.trim().length < 3) {
            alert("Title must be at least 3 characters.");
            return;
        }
        if (title.trim().length > 200) {
            alert("Title must be 200 characters or less.");
            return;
        }
        if (description && description.trim().length > 2000) {
            alert("Description must be 2000 characters or less.");
            return;
        }

        onSubmit({ title: title.trim(), description: description.trim() });
        setTitle("");
        setDescription("");
    }

    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                placeholder="Todo title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input"
                aria-label="Todo title"
            />
            <textarea
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea"
                aria-label="Todo description"
                rows={3}
            />
            <button className="btn" type="submit">
                {isEdit ? "Save Changes" : "Add Todo"}
            </button>
        </form>
    );
}
