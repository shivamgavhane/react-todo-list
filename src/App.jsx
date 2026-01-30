import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load from LocalStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addOrUpdateTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updated = tasks.map((t, i) =>
        i === editIndex ? { ...t, text: task } : t
      );
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: task, completed: false, extends: false }]);
    }
    setTask("");
  };

  const editTask = (index) => {
    setTask(tasks[index].text);
    setEditIndex(index);
  };

  const toggleTask = (index) => {
    const updated = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  const toggleExpand = (index) => {
  const updated = tasks.map((t, i) =>
    i === index ? { ...t, expanded: !t.expanded } : t
  );
  setTasks(updated);
};

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  return (
    <div className="container">
      <h1>To-Do List Web Application</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addOrUpdateTask}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} className={t.completed ? "completed" : ""}>
            <span 
              onClick={() => { 
                toggleTask(index); 
                toggleExpand(index);}}
                className={t.expanded ? "expanded" : ""}
            >
              {t.text}
            </span>
            <div className="actions">
              <button onClick={() => editTask(index)}>Edit</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {tasks.some((t) => t.completed) && (
        <button className="clear-btn" onClick={clearCompleted}>
          Clear Completed Tasks
        </button>
      )}
    </div>
  );
}

export default App;
