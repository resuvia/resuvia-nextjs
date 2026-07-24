"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
        padding: "10px 18px",
background: "rgba(15,23,42,0.75)",
backdropFilter: "blur(18px)",
borderBottom: "1px solid rgba(255,255,255,0.08)",
display: "flex",
justifyContent: "space-between",
alignItems: "center",
position: "fixed",
top: 0,
left: 0,
right: 0,
zIndex: 9999,
width: "100%",
height: "60px",
boxShadow: "0 10px 35px rgba(0,0,0,0.35)",
        }}
      >
  <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
  }}
>
  <img
    src="/logo.png"
    alt="Resuvia"
    style={{
      width: "55px",
      height: "55px",
      objectFit: "contain",
    }}
  />
  <h2
  style={{
    color: "#FFFFFF",
    fontSize: "24px",
    fontWeight: "800",
    margin: 0,
    letterSpacing: "1px",
  }}
>
  Resuvia
</h2>

</div>   
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            fontSize: "28px",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "#ffffff",
            transition: "0.3s",
            padding: "8px",
            borderRadius: "10px",
            boxShadow: "0 0 15px rgba(37,99,235,0.25)",
          }}
        >
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div
     style={{
  position: "fixed",
  top: "0",
  right: "0",
  width: "260px",
  height: "100vh",
  background: "#0F172A",

  paddingTop: "80px",
  paddingRight: "20px",
  paddingBottom: "20px",
  paddingLeft: "20px",

  display: "flex",
  flexDirection: "column",
  gap: "18px",
  boxShadow: "-10px 0 30px rgba(0,0,0,0.4)",
  animation: "slideIn 0.3s ease",
  zIndex: 999,
}}
        >
          <a
  href="#home"
  onClick={() => setMenuOpen(false)}
  style={{
    color: "#FFFFFF",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "17px",
  }}
>
  Home
</a>

          <a
  href="#services"
  onClick={() => setMenuOpen(false)}
  style={{
    color: "#FFFFFF",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "17px",
  }}
>
  Services
</a>

          <a
  href="#pricing"
  onClick={() => setMenuOpen(false)}
  style={{
    color: "#FFFFFF",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "17px",
  }}
>
  Pricing
</a>

          <a
  href="#contact"
  onClick={() => setMenuOpen(false)}
  style={{
    color: "#FFFFFF",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "17px",
  }}
>
  Contact
</a>


          <a
            href="https://wa.me/918429662753"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#25D366",
              color: "#fff",
              textDecoration: "none",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            📱 WhatsApp
          </a>
        </div>
      )}
    </>
  );
}