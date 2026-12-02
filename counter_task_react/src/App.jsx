import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import CounterTask from "./components/CounterTask";
import TaskCreation from "./components/TaskCreation";
import Registration from "./components/Registration";

function App() {
  return (
    <div>
      <CounterTask></CounterTask>
      <TaskCreation></TaskCreation>
      <Registration></Registration>
    </div>
  );
}

export default App;
