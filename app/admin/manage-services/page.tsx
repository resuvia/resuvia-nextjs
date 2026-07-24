"use client";

import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs, deleteDoc, doc,
  updateDoc } from "firebase/firestore";

export default function ManageServices() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    const loadServices = async () => {
      const snapshot = await getDocs(collection(db, "services"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setServices(data);
    };

    loadServices();
  }, []);

  const deleteService = async (id: string) => {
  const ok = confirm("Are you sure you want to delete this service?");

  if (!ok) return;

  await deleteDoc(doc(db, "services", id));

  alert("✅ Service Deleted");

  location.reload();
};
const editService = async (service: any) => {
  const newName = prompt("Service Name", service.service);
  const newPrice = prompt("Price", service.price);
  const newDescription = prompt("Description", service.description);

  if (!newName || !newPrice || !newDescription) return;

  await updateDoc(doc(db, "services", service.id), {
    service: newName,
    price: newPrice,
    description: newDescription,
  });

  location.reload();
};

  return (
    <div style={{ padding: "40px" }}>
      <h1>Manage Services</h1>

      {services.map((service) => (
        <div
          key={service.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >

          <img
  src={service.image}
  alt={service.service}
  style={{
    width: "200px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  }}
/>
          <h2>{service.service}</h2>
          <p>₹ {service.price}</p>
          <p>{service.description}</p>
          <button
  onClick={() => editService(service)}
  style={{
    background: "#2563EB",
    color: "white",
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer",
  }}
>
  Edit
</button>
          <button
  onClick={() => deleteService(service.id)}
  style={{
    background: "red",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  Delete
</button>
        </div>
      ))}
    </div>
  );
}