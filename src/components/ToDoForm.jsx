import React, { useState } from "react";
import "./ToDoForm.css";

function ToDoForm({ addTask }) {
    const [task, setTask] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (task.trim()) {
            addTask(task);
            setTask("");
        }
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Add a new task"
                className="input"
            />
            <button type="submit" className="btn">Add</button>
        </form>
    );
}
export default ToDoForm;