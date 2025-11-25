import React, { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import Filter from "../components/Filter.jsx";
import Search from "../components/Search.jsx";

export default function TaskDashboard() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Automatic notification simulation every 20 minutes
  useEffect(() => {
    const timer = setInterval(() => {
      const pending = tasks.filter((t) => t.status === "Pending");
      if (pending.length > 0) {
        // Simulated mail/notification - replace with real in production
        console.log("Simulated Notification: Pending Tasks:", pending);
      }
    }, 1000 * 60 * 20); // 20 minutes

    return () => clearInterval(timer);
  }, [tasks]);

  // CRUD Handlers
  const addTask = (task) => setTasks((prev) => [...prev, { ...task, id: Date.now() }]);
  const updateTask = (id, data) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));
  const toggleComplete = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" }
          : t
      )
    );

  // Filtering and Searching
  const filtered = tasks.filter((t) => {
    const passesFilter =
      filter === "All" ||
      (filter === "Completed" && t.status === "Completed") ||
      (filter === "Pending" && t.status === "Pending") ||
      (["High", "Medium", "Low"].includes(filter) && t.priority === filter);

    const passesSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()));

    return passesFilter && passesSearch;
  });

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mt-4 mb-6">Task Manager</h1>
      <TaskForm addTask={addTask} />
      <div className="flex items-center justify-between mb-4">
        <Filter filter={filter} setFilter={setFilter} />
        <Search search={search} setSearch={setSearch} />
      </div>
      <TaskList
        tasks={filtered}
        updateTask={updateTask}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}
