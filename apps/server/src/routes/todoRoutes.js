// Purpose: Map HTTP endpoints to controller actions.
// Why: Keeps endpoints aligned with the spec and easy to scan.

import { Router } from "express";
import {
    getAllTodos,
    createTodo,
    updateTodo,
    toggleDone,
    deleteTodo
} from "../controllers/todoController.js";

const router = Router();

router.get("/", getAllTodos);                 // GET    /api/todos
router.post("/", createTodo);                 // POST   /api/todos
router.put("/:id", updateTodo);               // PUT    /api/todos/:id
router.patch("/:id/done", toggleDone);        // PATCH  /api/todos/:id/done
router.delete("/:id", deleteTodo);            // DELETE /api/todos/:id

export default router;
