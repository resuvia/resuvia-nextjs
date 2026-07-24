"use client";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const loadOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(data);
    };

    loadOrders();
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>📦 Orders</h1>
      {orders.map((order) => (
  <div
    key={order.id}
    style={{
      background: "#1e293b",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
    }}
  >
    <h2>{order.name}</h2>

    <p>📞 {order.phone}</p>

    <p>📧 {order.email}</p>

    <p>🛒 {order.service}</p>

    <p>📝 {order.message}</p>

    <p>📌 Status: {order.status}</p>

    <button
      onClick={async () => {
        await updateDoc(doc(db, "orders", order.id), {
          status: "Completed",
        });

        alert("✅ Order Completed");
        location.reload();
      }}
      style={{
        background: "green",
        color: "white",
        padding: "8px 15px",
        border: "none",
        borderRadius: "6px",
        marginRight: "10px",
        cursor: "pointer",
      }}
    >
      Complete
    </button>

    <button
      onClick={async () => {
        if (!confirm("Delete this order?")) return;

        await deleteDoc(doc(db, "orders", order.id));

        alert("🗑️ Order Deleted");
        location.reload();
      }}
      style={{
        background: "red",
        color: "white",
        padding: "8px 15px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  </div>
))}

      {orders.length === 0 && (
  <p>Abhi koi order nahi hai.</p>
)}
    </div>
  );
}