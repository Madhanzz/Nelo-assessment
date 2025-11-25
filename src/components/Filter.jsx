import React from "react";

const filters = ["All", "Completed", "Pending", "High", "Medium", "Low"];

export default function Filter({ filter, setFilter }) {
  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-3 py-1 rounded ${
            filter === f ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
