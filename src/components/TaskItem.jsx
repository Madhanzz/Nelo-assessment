import React, { useState } from "react";

function PriorityBadge({ p }) {
  const map = { high: "bg-red-100 text-red-700", medium: "bg-yellow-100 text-yellow-700", low: "bg-green-100 text-green-700" };
  return <span className={`text-xs px-2 py-0.5 rounded ${map[p] || map.medium}`}>{p}</span>;
}

export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [priority, setPriority] = useState(task.priority || "medium");
  const [dueDate, setDueDate] = useState(task.dueDate || "");

  function save() {
    if (!title.trim()) {
      alert("Title required");
      return;
    }
    onUpdate(task.id, { title: title.trim(), description: description.trim(), priority, dueDate });
    setEditing(false);
  }

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex gap-3 items-start">
        <input
          type="checkbox"
          checked={!!task.completed}
          onChange={() => onToggle(task.id, { completed: !task.completed })}
        />
        <div>
          {editing ? (
            <div className="space-y-2">
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="border p-1 rounded w-full" />
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="border p-1 rounded w-full" rows={2} />
              <div className="flex gap-2 items-center">
                <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border p-1 rounded">
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="border p-1 rounded" />
              </div>
            </div>
          ) : (
            <>
              <div className={`font-medium ${task.completed ? "line-through text-slate-400" : ""}`}>{task.title}</div>
              {task.description && <div className="text-sm text-slate-600">{task.description}</div>}
              <div className="flex gap-2 items-center mt-2">
                <PriorityBadge p={task.priority} />
                <div className="text-xs text-slate-500">Due: {task.dueDate || "—"}</div>
                <div className={`text-xs px-2 py-0.5 rounded ${task.completed ? "bg-green-50 text-green-700" : "bg-gray-50 text-slate-600"}`}>
                  {task.completed ? "Completed" : "Pending"}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2 items-center">
        {editing ? (
          <>
            <button className="px-2 py-1 bg-blue-600 text-white rounded" onClick={save}>Save</button>
            <button className="px-2 py-1 border rounded" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button className="px-2 py-1 border rounded" onClick={() => setEditing(true)}>Edit</button>
            <button
              className="px-2 py-1 border rounded"
              onClick={() => {
                if (confirm("Delete this task?")) onDelete(task.id);
              }}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
