import { useEffect, useState } from "react";
import { DndContext } from "@dnd-kit/core";

import AddTask from "./components/AddTask";
import Board from "./components/board";
import SearchBar from "./components/SearchBar";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("kanban-tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "kanban-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = (text, priority) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      title: text.trim(),
      status: "todo",
      priority: priority,
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
  };

  const updateTask = (id, updates) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
            }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => task.id !== id
      )
    );
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    const validStatuses = [
      "todo",
      "progress",
      "done",
    ];

    if (!validStatuses.includes(newStatus)) {
      return;
    }

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: newStatus,
            }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="app">

        <h1>Kanban Board</h1>

        <AddTask
          addTask={addTask}
        />

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <Board
          tasks={filteredTasks}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />

      </div>
    </DndContext>
  );
}

export default App;
