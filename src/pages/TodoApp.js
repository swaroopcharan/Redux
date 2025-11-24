import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function TodoApp() {
  const [taskText, setTaskText] = useState("");
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.todo.tasks);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    dispatch({ type: "ADD_TASK", payload: taskText });
    setTaskText("");
  };

  const handleDeleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  return (
    <section className="page-container">
      <h1 className="page-title">TO-DO Application</h1>

      <div className="card">
        <h2 className="card-title">Add a Task</h2>
        <form className="todo-form" onSubmit={handleAddTask}>
          <input
            type="text"
            className="text-input"
            placeholder="Enter a task..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <button type="submit" className="primary-button">
            Add
          </button>
        </form>
      </div>

      <div className="card">
        <h2 className="card-title">TO-DO List (Redux)</h2>
        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet. Add something to do.</p>
        ) : (
          <ul className="todo-list">
            {tasks.map((task) => (
              <li key={task.id} className="todo-item">
                <span className="todo-text">{task.text}</span>
                <button
                  className="small-button danger-button"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label="Delete task"
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default TodoApp;
