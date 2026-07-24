"use client";

import Link from "next/link";

export default function PaymentPage() {
  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "25px",
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        textAlign: "center",
        color: "#111827",
      }}
    >
      <h1
  style={{
    color: "#111827",
    fontSize: "30px",
    fontWeight: "bold",
    marginBottom: "10px",
  }}
>
  💳 Complete Your Payment
</h1>

      <p
        style={{
        color: "#4B5563",
          fontSize: "16px",
          lineHeight: "1.5",
          marginBottom: "20px",
        }}
      >
        Please complete your payment to confirm your order.
      </p>

      <h2
        style={{
          color: "#2563eb",
          fontSize: "24px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Amount: ₹299
      </h2>

      <img
        src="/qr.png"
        alt="UPI QR Code"
        style={{
          width: "250px",
          margin: "20px auto",
          borderRadius: "10px",
        }}
      />

     <p
  style={{
    color: "#111827",
    fontSize: "17px",
    fontWeight: "600",
    marginTop: "15px",
  }}
>
  <strong>UPI ID:</strong> 8429662753@ptyes
</p>

      <Link href="/success">
        <button
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          ✅ I Have Paid
        </button>
      </Link>
    </div>
  );
}