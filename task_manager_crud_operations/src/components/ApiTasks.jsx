import { useState, useEffect } from "react";

function ApiTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos",
        );
        if (!response.ok) {
          throw Error("Failed to fetch tasks");
        }

        const data = await response.json();
        setTasks(data.slice(0, 10));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTasks();
  }, []);

  if (loading) {
    return <h2>Loading tasks....</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <>
      <h2>Tasks from API</h2>
      {tasks.map((e) => (
        <p key={e.title}>{e.title}</p>
      ))}
    </>
  );
}

export default ApiTasks;
