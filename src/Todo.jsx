import { useState } from "react";

export default function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
    alert("Task added successfully");
  };

  const toggleTask = (index) => {
    const updateTasks = [...tasks];
    updateTasks[index].completed = !updateTasks[index].completed;
    setTasks(updateTasks);
    const status = updateTasks[index].completed ? "completed" : "active";
    alert("Task marked as " + status);
  };

  const deletetask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    alert("Task deleted successfully");
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  const saveEdit = () => {
    if (editText.trim() === "") return;
    const updateTasks = [...tasks];
    updateTasks[editIndex].text = editText;
    setTasks(updateTasks);
    setEditIndex(null);
    setEditText("");
    alert("Task updated successfully");
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditText("");
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="todo-container">
      <h1 className="todo-title">To Do List</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter the task name"
          className="todo-input"
        />
        <button onClick={addTask} className="add-btn">Add Task</button>
      </div>

      <div className="filter-container">
        <button 
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button 
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button 
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <ul className="todo-list">
        {filteredTasks.length === 0 ? (
          <li className="no-data">No data available</li>
        ) : (
          filteredTasks.map((task, index) => (
            <li key={index} className={`todo-item ${task.completed ? 'completed' : ''}`}>
              {editIndex === index ? (
                <div className="edit-container">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="edit-input"
                  />
                  <button onClick={saveEdit} className="save-btn">Save</button>
                  <button onClick={cancelEdit} className="cancel-btn">Cancel</button>
                </div>
              ) : (
                <>
                  <span 
                    className="todo-text"
                    onClick={() => toggleTask(index)}
                  >
                    {task.text}
                  </span>
                  <div className="task-buttons">
                    {filter !== "completed" && !task.completed && (
                      <button 
                        onClick={() => startEdit(index)} 
                        className="edit-btn"
                      >
                        Edit
                      </button>
                    )}
                    <button 
                      onClick={() => deletetask(index)} 
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

