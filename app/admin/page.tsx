"use client";
import { useState } from "react";

export default function AdminPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
      }}
    >
      <div
        style={{
          background: "#111827",
          padding: "30px",
          borderRadius: "12px",
          width: "350px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "white" }}>🔐 Admin Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "20px",
            marginBottom: "15px",
            background: "#1f2937",
            color: "white",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />

        <input
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
          type={showPassword ? "text" : "password"}
          
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            background: "#1f2937",
            color: "white",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />
        <button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  style={{
    marginTop: "10px",
    marginBottom: "20px",
    background: "transparent",
    border: "none",
    color: "#22c55e",
    cursor: "pointer",
    fontSize: "15px",
  }}
>
  {showPassword ? "🙈 Hide Password" : "👁 Show Password"}
</button>

        <button
        onClick={() => {
            if (username === "admin" && password === "1234") {
                 localStorage.setItem("admin", "true");
                 window.location.href = "/admin/dashboard";
            } else {
                alert("❌ Wrong Username or Password");
                }
                }}
          style={{
            width: "100%",
            padding: "12px",
            background: "#22c55e",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}