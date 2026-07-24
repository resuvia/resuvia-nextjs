"use client";

import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function AddService() {

  const [service, setService] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const saveService = async () => {
    alert("Button Clicked");
    console.log("Trying to save...");

  try {

    let imageUrl = "";

if (image) {
  const data = new FormData();
  data.append("file", image);
  data.append("upload_preset", "ryt4x5zv");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/teblnfiu/image/upload",
    {
      method: "POST",
      body: data,
    }
  );

  const file = await res.json();
  imageUrl = file.secure_url;
}
    await addDoc(collection(db, "services"), {
      service,
      price,
      description,
      image: imageUrl,
    });

    console.log("Service saved successfully!");

    alert("✅ Service Saved Successfully!");

    setService("");
    setPrice("");
    setDescription("");
    setImage(null);
  } catch (error) {
    console.error(error);
    alert(String(error));
  }
};

  return (
    <div style={{ padding: "40px" }}>
      <h1>➕ Add New Service</h1>

      <input
        type="text"
        placeholder="Service Name"
        value={service}
        onChange={(e) => setService(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      />

      <input
        type="text"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: "100%", padding: "10px", height: "120px", marginBottom: "15px" }}
      />

      <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  }}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
  }}
/>
      <button
      onClick={saveService}
        style={{
          padding: "12px 20px",
          background: "#22c55e",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Save Service
      </button>
    </div>
  );
}