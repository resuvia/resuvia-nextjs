"use client";

import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function OrderPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
    const saveOrder = async () => {
  try {
    await addDoc(collection(db, "orders"), {
      name,
      phone,
      email,
      service,
      message,
      status: "Pending",
      createdAt: new Date().toLocaleString(),
      orderId: "RES-" + Date.now(),
    });

    alert("✅ Order Submitted Successfully!");
    location.assign("/payment");

    setName("");
    setPhone("");
    setEmail("");
    setService("");
    setMessage("");

  } catch (error) {
    console.error(error);
    alert("❌ Failed to submit order");
  }
};

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "30px",
      }}
    >
      <h1>📝 Place Your Order</h1>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
      />

      <input
        type="text"
        placeholder="Service Name"
        value={service}
        onChange={(e) => setService(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
      />

      <textarea
        placeholder="Your Details"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "100%",
          height: "120px",
          padding: "12px",
          marginBottom: "15px",
        }}
      />

      <button
      onClick={saveOrder}
        style={{
          width: "100%",
          padding: "15px",
          background: "#2563EB",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Submit Order
      </button>
    </div>
  );
}