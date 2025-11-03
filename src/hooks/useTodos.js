import {useEffect, useState, useCallback, useMemo} from "react";

export function useTodos() {
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [limitPerPage, setLimit] = useState(10);
    const [totalTodos, setTotalTodos] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchTodos = async () => {
            setIsLoading(true);
            setError(null);

            const skip = (currentPage - 1) * limitPerPage;

            try {
                const res = await fetch(`https://dummyjson.com/todos?limit=${limitPerPage}&skip=${skip}`, {
                    method: "GET"
                });
                if (!res.ok) {
                    throw new Error("Failed to fetch todos");
                }
                const data = await res.json();
                setTodos(data.todos);
                setTotalTodos(data.total);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchTodos();
    }, [currentPage, limitPerPage]);

        const filteredTodos = useMemo(() => {
            if (!searchTerm) {
                return todos;
            }
            return todos.filter(todo =>
                todo.todo.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }, [todos, searchTerm]);

        const totalPages = Math.ceil(totalTodos / limitPerPage);
        const canGoNext = currentPage < totalPages;
        const canGoPrev = currentPage > 1;

        const goToNextPage = useCallback(() => {
            if (canGoNext) {
                setCurrentPage(prev => prev + 1);
            }
        }, [canGoNext]);

        const goToPrevPage = useCallback(() => {
            if (canGoPrev) {
                setCurrentPage(prev => prev - 1);
            }
        }, [canGoPrev]);

        const setLimitPerPage = useCallback((limit) => {
            setLimit(limit);
            setCurrentPage(1);
        }, []);

        const deleteTodo = useCallback(async (id) => {
            const todoToDelete = todos.find(t => t.id === id);
            if (!todoToDelete) return;

            if (todoToDelete.isLocal) {
                setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
                return;
            }

            try {
                await fetch(`https://dummyjson.com/todos/${id}`, { method: "DELETE" });
                setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
            } catch (err) {
                setError(err.message);
            }
        }, [todos]);

        const toggleTodo = useCallback(async (id) => {
            const todo = todos.find((t) => t.id === id);
            if (!todo) return;

            const updated = { ...todo, completed: !todo.completed };

            if (todo.isLocal) {
                setTodos(prevTodos => prevTodos.map(t => t.id === id ? updated : t));
                return;
            }

            try {
                await fetch(`https://dummyjson.com/todos/${id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ completed: updated.completed })
                });
                setTodos(prevTodos => prevTodos.map(t => t.id === id ? updated : t));
            } catch (err) {
                setError(err.message);
            }
        }, [todos]);

    const addTodo = useCallback((task) => {
        const newTodo = {
            id: Date.now(),
            todo: task,
            completed: false,
            isLocal: true
        };
        setTodos(prevTodos => [newTodo, ...prevTodos]);
    }, []);

    const editTodoTitle = useCallback(async (id, newTitle) => {
        const todoToEdit = todos.find(t => t.id === id);
        if (!todoToEdit) return;

        if (todoToEdit.isLocal) {
            const updatedTodo = { ...todoToEdit, todo: newTitle };
            setTodos(prevTodos => prevTodos.map(t => (t.id === id ? updatedTodo : t)));
            return;
        }

        try {
            const res = await fetch(`https://dummyjson.com/todos/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ todo: newTitle })
            });
            if (!res.ok) throw new Error("Failed to update todo");

            const updatedTodo = await res.json();
            setTodos(prevTodos => prevTodos.map(t => t.id === id ? updatedTodo : t));
        } catch (err) {
            setError(err.message);
        }
    }, [todos]);

    return {todos: filteredTodos, isLoading, error, deleteTodo, toggleTodo, addTodo, editTodoTitle, searchTerm, setSearchTerm, currentPage, totalPages, totalTodos, limitPerPage, goToNextPage, goToPrevPage, setLimit: setLimitPerPage, canGoNext, canGoPrev};
}