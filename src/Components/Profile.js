import React, { useEffect, useState, useCallback} from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  // Load user details from backend
 const loadUser = useCallback(async ()  => {
    if (!userId) {
      alert("Please login first");
      navigate("/Login");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/auth/user/${userId}`);
      const data = await response.json();
      setUser(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load user details");
    }
  },[navigate, userId]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("userId");
    alert("Logged out successfully!");
    navigate("/Login");
  };

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  if (!user) {
    return <h2 style={{ textAlign: "center", marginTop: 50 }}>Loading profile...</h2>;
  }

  return (
    <div style={container}>
      <div style={card}>
        <h2>Your Profile</h2>

        <div style={infoBox}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.id}</p>
        </div>

        <button onClick={handleLogout} style={logoutBtn}>Logout</button>
      </div>
    </div>
  );
}

/* -------- Styles -------- */
const container = {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f2f2f2",
};

const card = {
  width: "360px",
  padding: "30px",
  background: "white",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
};

const infoBox = {
  textAlign: "left",
  marginTop: "20px",
  lineHeight: "1.8",
  fontSize: "16px",
};

const logoutBtn = {
  marginTop: "25px",
  width: "100%",
  padding: "12px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};
