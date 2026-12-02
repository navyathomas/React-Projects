import { useState } from "react";

function TaskCreation() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, title: "React 1" },
    { id: 2, title: "React 2" },
    { id: 3, title: "React 3" },
  ]);

  function addNewTask() {
    const newValues = { id: 4, title: newTask };
    setTasks([...tasks, newValues]);
    setNewTask("");
  }

  return (
    <div>
      <input
        type="text"
        value={newTask}
        placeholder="Enter a task"
        onChange={(e) => {
          setNewTask(e.target.value);
        }}
      ></input>
      <button onClick={addNewTask}>Add new task</button>
      {tasks.map((task) => (
        <div key={task.id}>
          <h>{task.title}</h>
        </div>
      ))}
    </div>
  );
}

export default TaskCreation;
