import { useEffect, useState } from "react";
import api from "../api";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err.response.data);
    }
  };

  const handleAddTodo = async () => {
    try {
      await api.post("/todos", { title, description, status: "pending" });
      setTitle("");
      setDescription("");
      fetchTodos();
    } catch (err) {
      console.error(err.response.data);
    }
  };

  const handleUpdateTodo = async (id, status) => {
    try {
      await api.put(`/todos/${id}`, { status });
      fetchTodos();
    } catch (err) {
      console.error(err.response.data);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      console.error(err.response.data);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add Todo</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <strong>{todo.title}</strong> - {todo.description} - {todo.status}
            <button
              onClick={() =>
                handleUpdateTodo(
                  todo._id,
                  todo.status === "pending" ? "completed" : "pending"
                )
              }
            >
              Toggle Status
            </button>
            <button onClick={() => handleDeleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
