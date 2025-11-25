import React, { useState } from "react";

export default function TaskList({ tasks, updateTask, deleteTask, toggleComplete }) {
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({});

  const startEdit = (t) => {
    setEdit(t.id);
    setForm({ ...t });
  };

  const cancelEdit = () => {
    setEdit(null);
    setForm({});
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveEdit = (id) => {
    updateTask(id, form);
    setEdit(null);
  };

  return (
    <div className="space-y-4">
      {tasks.length === 0 && <p>No tasks found.</p>}
      {tasks.map((t) => (
        <div
          key={t.id}
          className={`p-4 rounded border flex justify-between items-center ${t.status === "Completed" ? "bg-green-50" : "bg-white"}`}
        >
          {edit === t.id ? (
            <div className="flex-grow">
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="border p-1 rounded w-full mb-1"
              />
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="border p-1 rounded w-full mb-1"
              />
              <div className="flex gap-2 mb-1">
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="border rounded p-1"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="border rounded p-1"
                />
              </div>
            </div>
          ) : (
            <div className="flex-grow">
              <h3 className="font-semibold">{t.title}</h3>
              <p>{t.description}</p>
              <div className="flex gap-2 items-center mt-1">
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    t.priority === "High"
                      ? "bg-red-400 text-white"
                      : t.priority === "Medium"
                      ? "bg-yellow-400"
                      : "bg-green-400"
                  }`}
                >
                  {t.priority}
                </span>
                <span className="text-sm text-gray-600">{t.dueDate}</span>
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    t.status === "Completed" ? "bg-green-600 text-white" : "bg-gray-300"
                  }`}
                >
                  {t.status}
                </span>
              </div>
            </div>
          )}
          <div className="flex flex-col items-end gap-1 ml-4">
            {edit === t.id ? (
              <>
                <button
                  onClick={() => saveEdit(t.id)}
                  className="bg-green-600 text-white px-2 rounded mb-1"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="bg-gray-400 text-white px-2 rounded"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEdit(t)}
                  className="bg-blue-600 text-white px-2 rounded mb-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleComplete(t.id)}
                  className="bg-yellow-500 text-white px-2 rounded mb-1"
                >
                  {t.status === "Completed" ? "Mark Pending" : "Complete"}
                </button>
                <button
                  onClick={() => deleteTask(t.id)}
                  className="bg-red-600 text-white px-2 rounded"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
