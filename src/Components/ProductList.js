import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(err => {
        console.error(err);
        setProducts([]);
      });
  }, []);

  const addToCart = async (product) => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      navigate("/Login");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/cart/${userId}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id.toString(),
          title: product.title,
          price: product.price,
          quantity: 1,
        }),
      });

      if (!response.ok) throw new Error("Failed to add item");

      alert("Added to cart!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12
        }}
      >
        {products.map(p => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: 12,
              borderRadius: 8,
              position: "relative"
            }}
          >
            <div
              onClick={() => addToCart(p)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                cursor: "pointer",
                background: "#f5f5f5",
                borderRadius: "50%",
                padding: 8,
                fontSize: 20
              }}
            >
              🛒
            </div>

            <img
              src={p.thumbnail}
              alt={p.title}
              style={{
                width: "100%",
                height: 150,
                objectFit: "cover",
                borderRadius: 6
              }}
            />

            <h4>{p.title}</h4>
            <p style={{ fontSize: 13, opacity: 0.7 }}>{p.description}</p>
            <strong>₹{p.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
