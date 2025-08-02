import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (password === "admin123") {
      localStorage.setItem("admin", "true");
      navigate("/view-jobseekers");
    } else {
      setError("Invalid admin password.");
    }
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h2 className="text-xl font-bold mb-4">Admin Login</h2>
      <input
        type="password"
        placeholder="Enter admin password"
        className="w-full border p-2 mb-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-red-600 mb-2">{error}</p>}
      <button onClick={handleLogin} className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
    </div>
  );
}

export default AdminLogin;
