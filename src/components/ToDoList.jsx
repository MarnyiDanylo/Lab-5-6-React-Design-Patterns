import React from "react";
import "./ToDoList.css";
import ToDoItem from "./ToDoItem";
import ToDoForm from "./ToDoForm";
import { useTodos } from "../hooks/useTodos";

function ToDoList() {
    const { todos, isLoading, error, currentPage, limitPerPage, totalTodos, searchTerm, totalPages, canGoNext, canGoPrev, addTodo, deleteTodo, toggleTodo, editTodoTitle, goToNextPage, goToPrevPage, setLimit, setSearchTerm } = useTodos();

    if (isLoading) {
        return <p style={{color: "black"}}>Loading...</p>;
    }
    if (error) {
        return <p style={{color: "red"}}>Error: {error}</p>;
    }

    return (
        <div className="todo-list">
            <ToDoForm addTask={addTodo} />
            <input
                type="text"
                placeholder="Search todos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />

            <div className="pagination-controls">
                <button onClick={goToPrevPage} disabled={!canGoPrev}>
                    Previous
                </button>
                <span>
                    Page {currentPage} of {totalPages}
                </span>
                <button onClick={goToNextPage} disabled={!canGoNext}>
                    Next
                </button>
                <div className="pagination-info">
                    <select
                        value={limitPerPage}
                        onChange={(e) => setLimit(Number(e.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                    per page (Total Todos: {totalTodos})
                 </div>
            </div>

            <ul className="list">
                {todos.length > 0 ? (
                    todos.map((todo) => (
                        <ToDoItem
                            key={todo.id}
                            id={todo.id}
                            task={todo.todo}
                            completed={todo.completed}
                            onToggle={() => toggleTodo(todo.id)}
                            onDelete={() => deleteTodo(todo.id)}
                            onEdit={editTodoTitle}
                        />
                    ))
                ) : (
                    <p style={{textAlign: "center", color: "black"}}>
                        {searchTerm ? "No tasks match your search." : "No tasks found."}
                    </p>
                )}
            </ul>
        </div>
    );
}

export default ToDoList;