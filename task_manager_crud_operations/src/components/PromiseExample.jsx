import { useState } from "react";

function PromiseExample() {
  const [message, setMessage] = useState("");

  function getTasks() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = true;
        if (success) {
          resolve("Tasks loaded");
        } else {
          reject("Unable to load tasks");
        }
      }, 2000);
    });
  }

  async function handleClick() {
    setMessage("Loading");
    try {
      const result = await getTasks();
      setMessage(result);
    } catch (e) {
      setMessage(e);
    }
  }

  return (
    <>
      <h2>Task FLow Promise Demo</h2>
      <button onClick={handleClick}>Load Tasks</button>
      <p>{message}</p>
    </>
  );
}

export default PromiseExample;
