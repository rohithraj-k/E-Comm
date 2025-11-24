import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  // Fetch cart from backend
  const loadCart = async () => {
    if (!userId) {
      alert("Please login to view cart");
      navigate("/Login");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8080/api/cart/${userId}`);
      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load cart");
    }
  };

  // Remove item
  const removeItem = async (productId) => {
    try {
      await fetch(
        `http://localhost:8080/api/cart/${userId}/items/${productId}`,
        {
          method: "DELETE",
        }
      );

      loadCart(); // reload cart after removing
    } catch (err) {
      alert("Failed to remove item");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  if (!cart) return <h2 style={{ textAlign: "center", marginTop: 50 }}>Loading cart...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {/* If cart is empty */}
      {cart.items.length === 0 && (
        <h3 style={{ opacity: 0.6, marginTop: 20 }}>Your cart is empty 😢</h3>
      )}

      {/* Cart Items */}
      <div style={{ marginTop: 20 }}>
        {cart.items.map((item) => (
          <div
            key={item.productId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 15px",
              border: "1px solid #ccc",
              borderRadius: 6,
              marginBottom: 12,
            }}
          >
            <div>
              <h4 style={{ margin: 0 }}>{item.title}</h4>
              <p style={{ margin: "5px 0", opacity: 0.7 }}>₹{item.price}</p>
              <p style={{ margin: 0 }}>Qty: {item.quantity}</p>
            </div>

            <button
              onClick={() => removeItem(item.productId)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: 5,
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Total Amount */}
      {cart.items.length > 0 && (
        <h2 style={{ marginTop: 20 }}>Total: ₹{cart.totalAmount}</h2>
      )}
    </div>
  );
}
