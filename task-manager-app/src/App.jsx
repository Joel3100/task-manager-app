import { useState, useEffect, use } from "react";

import TaskInput from "./components/Todo/TaskInput";
import TaskList from "./components/Todo/TaskList";
import TaskSearch from "./components/Todo/TaskSearch";
import TaskFiltered from "./components/Todo/TaskFiltered";
import TaskCounter from "./components/Todo/TaskCounter";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(text, category, dueDate) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
      category: category,
      dueDate: dueDate,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function handleDeleteTask(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmDelete) return;

    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function handleToggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleEditTask(id, newText) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task,
      ),
    );
  }

  function handleSearchTask(searchValue) {
    setSearchTerm(searchValue);
  }

  const filteredTasks = tasks
    .filter((task) =>
      task.text.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;

      return true;
    })
    .filter((task) => {
      if (categoryFilter === "all") {
        return true;
      }

      return task.category === categoryFilter;
    });

  const totalTasks = tasks.length;
  const activeTasks = tasks.filter((task) => !task.completed).length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const categoryCounts = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <div className="app-container">
        <h1 className="app-title">Smart Task Manager App</h1>

        <TaskInput onAddTask={handleAddTask} />
        <TaskSearch onSearchTask={handleSearchTask} />
        <TaskList
          items={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onToggleTask={handleToggleTask}
          onEditTask={handleEditTask}
        />
        <TaskCounter
          total={totalTasks}
          active={activeTasks}
          completed={completedTasks}
          categoryCounts={categoryCounts}
        />
        <TaskFiltered
          currentFilter={filter}
          onSetFilter={setFilter}
          currentCategoryFilter={categoryFilter}
          onSetCategoryFilter={setCategoryFilter}
        />
      </div>
    </>
  );
}

export default App;
