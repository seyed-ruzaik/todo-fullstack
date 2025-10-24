// Purpose: Business logic separated from routes for clarity & testability.
// Why: Makes routes thin and easier to maintain.

import Todo from "../models/Todo.js";

export async function getAllTodos(req, res, next) {
    try {
        // Sort newest first for a nice UX
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        next(err);
    }
}

export async function createTodo(req, res, next) {
    try {
        const { title, description } = req.body;
        if (!title || !title.trim()) {
            return res.status(400).json({ message: "Title is required." });
        }
        const todo = await Todo.create({ title: title.trim(), description: (description || "").trim() });
        res.status(201).json(todo);
    } catch (err) {

        next(err);
    }
}

export async function updateTodo(req, res, next) {
    try {
        const { id } = req.params;
        const { title, description } = req.body;
        const updates = {};
        if (title !== undefined) updates.title = title.trim();
        if (description !== undefined) updates.description = description.trim();

        const todo = await Todo.findByIdAndUpdate(id, updates, { new: true });
        if (!todo) return res.status(404).json({ message: "Todo not found." });
        res.json(todo);
    } catch (err) {
        next(err);
    }
}

export async function toggleDone(req, res, next) {
    try {
        const { id } = req.params;
        const todo = await Todo.findById(id);
        if (!todo) return res.status(404).json({ message: "Todo not found." });
        todo.done = !todo.done;
        await todo.save();
        res.json(todo);
    } catch (err) {
        next(err);
    }
}

export async function deleteTodo(req, res, next) {
    try {
        const { id } = req.params;
        const todo = await Todo.findByIdAndDelete(id);
        if (!todo) return res.status(404).json({ message: "Todo not found." });
        res.status(204).send(); // No content, indicates successful deletion
    } catch (err) {
        next(err);
    }
}
