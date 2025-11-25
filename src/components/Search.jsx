import React, { useRef } from 'react';

export default function Search({ search, setSearch }) {
  const timeoutRef = useRef();

  const handleChange = (e) => {
    const value = e.target.value;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setSearch(value);
    }, 500);
  };

  return (
    <input
      type="text"
      className="border rounded p-2 w-72"
      placeholder="Search tasks..."
      defaultValue={search}
      onChange={handleChange}
    />
  );
}
