import { useState } from "react";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Practice React useState", completed: true },
    { id: 2, name: "Complete all 5 practicals", completed: false },
  ]);
  const [taskName, setTaskName] = useState("");
  const [filter, setFilter] = useState("all");

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const handleAdd = () => {
    if (taskName.trim() === "") return;
    const item = {
      id: Date.now(),
      name: taskName.trim(),
      completed: false,
    };
    setTasks([item, ...tasks]);
    setTaskName("");
  };

  const handleToggle = (id) => {
    const updatedList = tasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
    setTasks(updatedList);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingName("");
    }
  };

  const beginEdit = (item) => {
    setEditingId(item.id);
    setEditingName(item.name);
  };

  const confirmEdit = (id) => {
    if (editingName.trim() === "") return;
    const updatedList = tasks.map((item) =>
      item.id === id ? { ...item, name: editingName.trim() } : item,
    );
    setTasks(updatedList);
    setEditingId(null);
    setEditingName("");
  };

  const filteredList = tasks.filter((item) => {
    if (filter === "pending") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  const doneCount = tasks.filter((item) => item.completed).length;
  const pendingCount = tasks.length - doneCount;

  return (
    <div className="todo-container">
      <div className="todo-card">
        <div className="todo-header">
          <h1>To-Do List</h1>
          <div className="stats-bar">
            <span className="stat-pill total">Total: {tasks.length}</span>
            <span className="stat-pill pending">Pending: {pendingCount}</span>
            <span className="stat-pill completed">Completed: {doneCount}</span>
          </div>
        </div>

        <div className="add-task-form">
          <input
            type="text"
            placeholder="Write a task..."
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
          <button className="btn-primary" onClick={handleAdd}>
            Add Task
          </button>
        </div>

        <div className="filter-bar">
          <button
            className={filter === "all" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={
              filter === "pending" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button
            className={
              filter === "completed" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        <ul className="task-list">
          {filteredList.map((item) => (
            <li
              key={item.id}
              className={
                item.completed ? "task-item is-completed" : "task-item"
              }
            >
              {editingId === item.id ? (
                <div className="edit-row">
                  <input
                    className="edit-input"
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                  />
                  <button
                    className="btn-success"
                    onClick={() => confirmEdit(item.id)}
                  >
                    Save
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <label className="task-left">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggle(item.id)}
                    />
                    <span className="task-text">{item.name}</span>
                  </label>
                  <div className="task-actions">
                    <span
                      className={
                        item.completed
                          ? "status-badge done"
                          : "status-badge pending"
                      }
                    >
                      {item.completed ? "Completed" : "Pending"}
                    </span>
                    <button
                      className="btn-edit"
                      onClick={() => beginEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
