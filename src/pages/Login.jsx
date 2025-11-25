import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      sessionStorage.setItem("loggedIn", true);
      navigate("/dashboard");
    } else {
      alert("Please enter both email and password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white rounded p-8 shadow w-80">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <label className="block">
          Email
          <input
            type="email"
            className="w-full border rounded px-2 py-2 mt-1 mb-3"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="block">
          Password
          <input
            type="password"
            className="w-full border rounded px-2 py-2 mt-1 mb-4"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="bg-blue-600 text-white w-full rounded py-2 mt-2 hover:bg-blue-700">
          Log in
        </button>
      </form>
    </div>
  );
}
