import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Invalid email or password");
      }

      const user = await response.json();

      // Save logged-in userId
      localStorage.setItem("userId", user.id);

      alert("Login successful!");
      navigate("/LandingPage");

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={container}>
      {/* FIX: call handleLogin instead of handleSubmit */}
      <form style={card} onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          style={input}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          style={input}
          required
        />

        <button type="submit" style={btn}>Login</button>

        <p style={{ marginTop: "10px" }}>
          Don't have an account?{" "}
          <Link to="/" style={link}>Sign up</Link>
        </p>
      </form>
    </div>
  );
}

/* ------------ Styles ----------- */
const container = {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f2f2f2",
};

const card = {
  width: "320px",
  padding: "30px",
  background: "white",
  borderRadius: "8px",
  textAlign: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid gray",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "black",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const link = {
  color: "blue",
  textDecoration: "none",
};
