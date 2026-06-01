import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const handleAddTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const filteredTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id);

    setTasks(updatedTasks);
  };

  return (
    <div className="app-shell">
      <div className="todo-card">
        <h1 className="title">My ToDo List</h1>

        <div className="form-row">
          <input
            type="text"
            className="task-input"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="primary-btn" onClick={handleAddTask}>
            Add Task
          </button>
        </div>

        <div className="form-row">
          <input
            type="text"
            className="search-input"
            placeholder="Search Task"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredTasks.length > 0 ? (
          <div className="task-list">
            {filteredTasks.map((item) => (
              <div className="task-item" key={item.id}>
                <p>{item.title}</p>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No Tasks Available</p>
        )}
      </div>
    </div>
  );
}
export default App;








