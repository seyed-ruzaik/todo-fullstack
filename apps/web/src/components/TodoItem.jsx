// Purpose: Single todo row with actions (toggle, edit, delete).
// Why: Keeps App.jsx clean and responsibilities separated.

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    return (
        <div className="todo">
            <div className="todo-left">
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo._id)}
                    aria-label={`Mark ${todo.title} ${todo.done ? "undone" : "done"}`}
                />
                <div className="todo-texts">
                    <div className={`todo-title ${todo.done ? "done" : ""}`}>{todo.title}</div>
                    {todo.description ? (
                        <div className="todo-desc">{todo.description}</div>
                    ) : null}
                </div>
            </div>
            <div className="todo-actions">
                <button className="btn-secondary" onClick={() => onEdit(todo)}>Edit</button>
                <button className="btn-danger" onClick={() => onDelete(todo._id)}>Delete</button>
            </div>
        </div>
    );
}
