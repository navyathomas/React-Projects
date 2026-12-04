import { useEffect, useState } from "react";

function TaskManger() {
  const [newTask, setNewTask] = useState("");
  const [editingTaskId, setEditingTaskID] = useState(null);
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Practice Java Script", completed: true },
    { id: 3, title: "Build Task Flow", completed: false },
  ]);

  // CREATE: Add a new task
  function addTask(e) {
    e.preventDefault();
    if (newTask.trim() === "") {
      return;
    }
    const task = { id: Date.now(), title: newTask.trim(), completed: false };
    setTasks([...tasks, task]);
    setNewTask("");
  }

  /// UPDATE: Mark task completed
  function toggleTask(id) {
    setTasks((previousTask) =>
      previousTask.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            completed: !task.completed,
          };
        }
        return task;
      }),
    );
  }

  // DELETE: Remove task
  function deleteTask(id) {
    setTasks((previousTask) => previousTask.filter((task) => task.id !== id));
  }

  function updateTask(e) {
    e.preventDefault();
    if (newTask.trim() === "") {
      return;
    }

    setTasks((previousTask) =>
      previousTask.map((task) => {
        if (task.id === editingTaskId) {
          return {
            ...task,
            title: newTask.trim(),
          };
        }

        return task;
      }),
    );

    setNewTask("");
    setEditingTaskID(null);
  }

  function editTask(task) {
    setNewTask(task.title);
    setEditingTaskID(task.id);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editingTaskId !== null) {
      updateTask(e);
    } else {
      addTask(e);
    }
  }

  const completedTaks = tasks.filter((e) => e.completed).length;
  const pendindTasks = tasks.length - completedTaks;

  return (
    <div>
      <h1>Task Flow</h1>
      <h2>Task Manager</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTask}
          placeholder="Enter a task"
          onChange={(e) => setNewTask(e.target.value)}
        ></input>
        <button type="submit">
          {editingTaskId !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      <br></br>
      <br></br>

      <h2>My Tasks</h2>
      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          ></input>
          <span
            style={{ textDecoration: task.completed ? "line-through" : "none" }}
          >
            {task.title}
          </span>
          <button type="button" onClick={() => editTask(task)}>
            Edit
          </button>
          <button type="button" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}

      <br></br>
      <br></br>
      <h2>Task Statistics</h2>
      <p>Total tasks: {tasks.length}</p>
      <p>Completed tasks: {completedTaks}</p>
      <p>Pending tasks: {pendindTasks}</p>
    </div>
  );
}

export default TaskManger;
