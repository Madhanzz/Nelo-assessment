import React, { useState } from "react";

const initial = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  status: "Pending"
};

export default function TaskForm({ addTask }) {
  const [form, setForm] = useState(initial);
  const [err, setErr] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErr({ ...err, [e.target.name]: "" });
  };

  const validate = () => {
    let error = {};
    if (!form.title.trim()) error.title = "Title required";
    if (!form.dueDate) error.dueDate = "Due date required";
    setErr(error);
    return Object.keys(error).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    addTask(form);
    setForm(initial);
  };

  return (
    <form onSubmit={onSubmit} className="bg-white rounded p-4 shadow mb-6">
      <div className="mb-2">
        <label>Title*</label>
        <input
          name="title"
          className="block w-full border p-2 rounded mt-1"
          value={form.title}
          onChange={handleChange}
        />
        {err.title && <span className="text-red-600 text-sm">{err.title}</span>}
      </div>
      <div className="mb-2">
        <label>Description</label>
        <textarea
          name="description"
          className="block w-full border p-2 rounded mt-1"
          value={form.description}
          onChange={handleChange}
        />
      </div>
      <div className="flex gap-4 mb-2">
        <div>
          <label>Priority</label>
          <select
            name="priority"
            className="border mt-1 p-2 rounded"
            value={form.priority}
            onChange={handleChange}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <div>
          <label>Due Date*</label>
          <input
            type="date"
            name="dueDate"
            className="border mt-1 p-2 rounded"
            value={form.dueDate}
            onChange={handleChange}
          />
          {err.dueDate && (
            <span className="text-red-600 text-sm block">{err.dueDate}</span>
          )}
        </div>
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700">
        Add Task
      </button>
    </form>
  );
}
