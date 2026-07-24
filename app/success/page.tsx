"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1 style={{ color: "green" }}>🎉 Order Placed Successfully!</h1>

      <p>Thank you for choosing <b>Resuvia.in</b>.</p>

      <p>Our team will contact you soon.</p>

      <Link href="/">
        <button
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🏠 Back to Home
        </button>
      </Link>
    </div>
  );
}