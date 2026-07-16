"use client";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#ffffff",
        color: "#111827",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: "#2563EB", margin: 0 }}>🚀 Resuvia</h2>

      <div>
        <a href="#home" style={{ color: "#111827", marginRight: "20px", textDecoration: "none"}}>Home</a>
        <a href="#services" style={{ color: "#111827", marginRight: "20px", textDecoration: "none" }}>Services</a>
        <a href="#pricing" style={{ color: "#111827", marginRight: "20px", textDecoration: "none" }}>Pricing</a>
        <a href="#contact" style={{ color: "#111827" }}>Contact</a>
        <a
        href="https://wa.me/918429662753"
        style={{
          background: "#25D366",
          color: "white",
          padding: "10px 18px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          marginLeft: "20px",
         }}
        >
          📱 WhatsApp
          </a>  
      </div>
    </nav>
  );
}