import React from "react";

export default function Home() {
  return (
    <div style={footerContainer}>

      <div style={box}>
        <h3>Rate Us</h3>
      </div>

      <div style={box}>
        <h3>Get to know us</h3>
        <h5><i>About Us</i></h5>
      </div>

      <div style={box}>
        <h3>Connect with us</h3>
        <h5><i>Facebook</i></h5>
        <h5><i>Twitter</i></h5>
        <h5><i>Instagram</i></h5>
      </div>

    </div>
  );
}

const footerContainer = {
  display: "flex",
  justifyContent: "space-between",
  padding: "30px",
  background: "#000000ff",
  color:"white"
};

const box = {
  width: "10%",
};
