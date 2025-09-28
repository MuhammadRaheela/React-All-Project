import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, removeTask, toggleTask } from "./features/todoSlice";

const TodoList = () => {
  const [task, setTask] = useState("");
  const tasks = useSelector((state) => state.todos.tasks);
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (task.trim()) {
      dispatch(addTask(task));
      setTask("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>📝 To-Do List</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={handleAddTask}>➕ Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li key={t.id} style={{ textDecoration: t.completed ? "line-through" : "none" }}>
            <span onClick={() => dispatch(toggleTask(t.id))} style={{ cursor: "pointer" }}>
              {t.text}
            </span>
            <button onClick={() => dispatch(removeTask(t.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
