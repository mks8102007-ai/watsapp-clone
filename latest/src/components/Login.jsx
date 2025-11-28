import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Allowed credentials
  const VALID_USER = "mounika";
  const VALID_PASS = "1234";

  const handleLogin = () => {
    if (userId === VALID_USER && password === VALID_PASS) {
      navigate("/home", { state: { username: userId } });
    } else {
      setError("Invalid User ID or Password ❌");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundColor: "#111B21",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <h1 style={{ marginBottom: "30px", color: "#25D366" }}>
        WhatsApp Login
      </h1>

      <input
        type="text"
        placeholder="Enter User ID"
        onChange={(e) => setUserId(e.target.value)}
        style={{
          padding: "12px",
          width: "250px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "15px",
          outline: "none",
        }}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "12px",
          width: "250px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "20px",
          outline: "none",
        }}
      />

      {error && (
        <p style={{ color: "#ff4d4d", marginBottom: "10px" }}>{error}</p>
      )}

      <button
        onClick={handleLogin}
        style={{
          padding: "10px 35px",
          backgroundColor: "#25D366",
          border: "none",
          borderRadius: "8px",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
