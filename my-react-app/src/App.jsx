import { useState } from "react";
import "./App.css"; 

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  function handleAdd() {
    if (!newTodo.trim()) {
      alert("Please enter a todo!");
      return;
    }

    if (editId) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, text: newTodo } : todo
      );
      setTodos(updatedTodos);
      setEditId(null);
      setNewTodo("");
    } else {
      setTodos([...todos, { id: Date.now(), text: newTodo }]);
      setNewTodo("");
    }
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleEdit(id) {
    const todoToEdit = todos.find((todo) => todo.id === id);
    setNewTodo(todoToEdit.text);
    setEditId(id);
  }

  function handleCancelEdit() {
    setEditId(null);
    setNewTodo("");
  }

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="todo-container">
      <h1 className="title">📝 Todo App</h1>

      {/* 🔍 Search Bar on Top */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search todos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* ➕ Add / Update Section */}
      <div className="add-section">
        <input
          type="text"
          placeholder="Enter your todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={handleAdd}>{editId ? "Update" : "Add"}</button>
        {editId && <button onClick={handleCancelEdit}>Cancel</button>}
      </div>

      {/* 📋 Todo List */}
      <div className="todos-list">
        {filteredTodos.length === 0 ? (
          <p className="no-todo">No todos found!</p>
        ) : (
          filteredTodos.map((todo) => (
            <div className="todo-item" key={todo.id}>
              <h3>{todo.text}</h3>
              <div className="actions">
                <button className="edit-btn" onClick={() => handleEdit(todo.id)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
