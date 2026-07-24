"use client";

import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Dashboard() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [completedOrders, setCompletedOrders] = useState(0);
  const [totalServices, setTotalServices] = useState(0);

  useEffect(() => {

    if (localStorage.getItem("admin") !== "true") {
      window.location.href = "/admin";
      return;
    }

    const loadData = async () => {
      const orderSnap = await getDocs(collection(db, "orders"));
      const orders = orderSnap.docs.map((doc) => doc.data());

      setTotalOrders(orders.length);
      setPendingOrders(
        orders.filter((o: any) => o.status === "Pending").length
      );
      setCompletedOrders(
        orders.filter((o: any) => o.status === "Completed").length
      );

      const serviceSnap = await getDocs(collection(db, "services"));
      setTotalServices(serviceSnap.size);
    };

    loadData();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>📊 Admin Dashboard</h1>
      <button
  onClick={() => {
    localStorage.removeItem("admin");
    window.location.href = "/admin";
  }}
  style={{
    background: "red",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
  Logout
</button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div style={{ background: "#2563EB", color: "white", padding: "20px", borderRadius: "12px" }}>
          <h2>{totalOrders}</h2>
          <p>Total Orders</p>
        </div>

        <div style={{ background: "#F59E0B", color: "white", padding: "20px", borderRadius: "12px" }}>
          <h2>{pendingOrders}</h2>
          <p>Pending Orders</p>
        </div>

        <div style={{ background: "#22C55E", color: "white", padding: "20px", borderRadius: "12px" }}>
          <h2>{completedOrders}</h2>
          <p>Completed Orders</p>
        </div>

        <div style={{ background: "#7C3AED", color: "white", padding: "20px", borderRadius: "12px" }}>
          <h2>{totalServices}</h2>
          <p>Total Services</p>
        </div>
      </div>
    </div>
  );
}