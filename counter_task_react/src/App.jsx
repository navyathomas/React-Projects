import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import CounterTask from "./components/CounterTask";
import TaskCreation from "./components/TaskCreation";

function App() {
  return (
    <div>
      <CounterTask></CounterTask>
      <TaskCreation></TaskCreation>
    </div>
  );
}

export default App;
