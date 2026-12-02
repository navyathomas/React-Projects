import { useState } from "react";

function CounterTask() {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState(false);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h1>{status ? "Completed" : "Pending"}</h1>
      <button onClick={() => setStatus(!status)}>Change Task</button>
      <button
        onClick={() => setCount(count + 1)}
        style={{ marginBottom: "34px" }}
      >
        Increment Counter Value
      </button>
    </div>
  );
}

export default CounterTask;
