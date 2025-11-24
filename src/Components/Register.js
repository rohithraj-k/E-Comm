import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to register");
      }

      const user = await response.json();
      localStorage.setItem("userId", user.id);

      alert("Account created!");
      navigate("/LandingPage");

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={container}>
      {/* FIX: call handleRegister instead of handleSubmit */}
      <form style={card} onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={input}
          required
        />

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
          placeholder="Create Password"
          value={form.password}
          onChange={handleChange}
          style={input}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          style={input}
          required
        />

        <button type="submit" style={btn}>Register</button>

        <p style={{ marginTop: "10px" }}>
          Already have an account?{" "}
          <Link to="/Login" style={link}>Login</Link>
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
  width: "330px",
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
