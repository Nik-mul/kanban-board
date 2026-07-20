import { useState } from "react";
import Board from "./components/board";
import AddTask from "./components/AddTask";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      title: text,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="app">
      <h1>Kanban Board</h1>

      <AddTask addTask={addTask} />

      <Board
        tasks={tasks}
        deleteTask={deleteTask}
        moveTask={moveTask}
      />
    </div>
  );
}

export default App;