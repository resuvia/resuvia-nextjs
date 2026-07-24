"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import Link from "next/link";
export default function Home() {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });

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
  return (
    <main
    id="home"
    className="animated-bg"
      style={{
minHeight: "100vh",
fontFamily: "Arial, sans-serif",
paddingTop: "80px",
paddingRight: "20px",
paddingBottom: "40px",
paddingLeft: "20px",
textAlign: "center",
overflowX: "hidden",
position: "relative",
      }}
    >

      <div className="glow1"></div>
<div className="glow2"></div>
<div className="glow3"></div>

      
   <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "30px",
    maxWidth: "1200px",
    margin: "40px auto",
    position: "relative",
    zIndex: 2,
  }}
>
  {/* Left Side */}
 <div
  style={{
    flex: 1,
    minWidth: "300px",
    textAlign: "left",
  }}
>
    <p
      style={{
        color: "#22C55E",
        fontWeight: "bold",
        fontSize: "18px",
        letterSpacing: "2px",
      }}
    >
      🚀 CAREER ACCELERATOR
    </p>

    <h1
      style={{
        fontSize: "clamp(42px,7vw,72px)",
        color: "#F8FAFC",
        fontWeight: "900",
        lineHeight: "1.15",
        
      }}
    >
      Professional ATS Resume <br />
      <span style={{ color: "#22C55E" }}>
        Get Hired Faster.
      </span>
    </h1>

    <p
      style={{
        color: "#CBD5E1",
        fontSize: "20px",
        marginTop: "20px",
        lineHeight: "1.8",
        maxWidth: "600px",
      }}
    >
      ATS Resume, LinkedIn Optimization &
      Naukri Profile that help you get more interviews.
    </p>

    <div
      style={{
        display: "flex",
        gap: "15px",
        marginTop: "35px",
        flexWrap: "wrap",
      }}
    >
      <Link href="/order">
        <button
          style={{
            background: "#2563EB",
            color: "#fff",
            padding: "16px 32px",
            borderRadius: "50px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Order Now
        </button>
      </Link>

      <a href="#services">
        <button
          style={{
            background: "transparent",
            color: "#fff",
            padding: "16px 32px",
            borderRadius: "50px",
            border: "2px solid #2563EB",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          View Services
        </button>
      </a>
    </div>
  </div>

  {/* Right Side */}
 <div
  className="hero-image"
 style={{
  flex: 1,
  minWidth: "300px",
  display: "flex",
  justifyContent: "center",
}}
>
    <img
  src="/hero.png"
  alt="Resume"
  className="hero-img"
  style={{
    width: "100%",
    maxWidth: "500px",
    height: "auto",
    borderRadius: "24px",
    boxShadow: "0 25px 80px rgba(37,99,235,.25)",
  }}
/>
  </div>
</div>

<div
  style={{
    position: "absolute",
    top: "120px",
    left: "-120px",
    width: "300px",
    height: "300px",
    background: "#2563EB",
    borderRadius: "50%",
    opacity: 0.25,
    filter: "blur(90px)",
    zIndex: 0,
  }}
/>

<div
  style={{
    position: "absolute",
    bottom: "120px",
    right: "-120px",
    width: "350px",
    height: "350px",
    background: "#22C55E",
    borderRadius: "50%",
    opacity: 0.2,
    filter: "blur(100px)",
    zIndex: 0,
  }}
/>

      {/* Services Section */}

 <div
  style={{
    marginTop: "70px",
    textAlign: "center",
  }}
>
  <p
    style={{
      color: "#94A3B8",
      letterSpacing: "2px",
      fontWeight: "bold",
      marginBottom: "25px",
    }}
  >
    TRUSTED BY JOB SEEKERS ACROSS INDIA 🇮🇳
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "20px",
    }}
  >
    {[
      "ATS Friendly",
      "24 Hour Delivery",
      "Unlimited Revisions",
      "1000+ Happy Customers",
    ].map((item) => (
      <div
        key={item}
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          padding: "15px 25px",
          borderRadius: "50px",
          color: "#FFFFFF",
          fontWeight: "bold",
        }}
      >
        ✅ {item}
      </div>
    ))}
  </div>
</div>     

<div
  style={{
    marginTop: "80px",
    textAlign: "center",
  }}
>
  <h2
    style={{
      fontSize: "42px",
      color: "#fff",
      fontWeight: "bold",
    }}
  >
    Our Services
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      fontSize: "18px",
      marginBottom: "40px",
    }}
  >
    Choose the perfect career service to boost your chances of getting hired.
  </p>
</div>

<div
  id="services"
  style={{
    marginTop: "80px",
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    gap: "25px",
    flexWrap: "wrap",
  }}
>
 {services.map((service) => (
  <motion.div
  className="service-card"
    key={service.id}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.1 }}
    whileHover={{ scale: 1.05, y: -8 }}
    data-aos="fade-up"
    style={{
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.15)",
  padding: "30px",
  width: "100%",
  maxWidth: "320px",
  borderRadius: "20px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
}}
  >
      <img
  src={service.image}
  alt={service.service}
   onError={() => console.log("Image failed:", service.image)}
  onLoad={() => console.log("Image loaded")}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "15px",
  }}
/>

      <h2 style={{ color: "#FFFFFF" }}>{service.service}</h2>

      <p style={{ color: "#CBD5E1" }}>
        {service.description}
      </p>

      <h3 style={{ color: "#2563EB" }}>
        ₹{service.price}
      </h3>

      <Link href={`/order?service=${encodeURIComponent(service.service)}`}>
  <button
  className="premium-btn"
    style={{
      marginTop: "15px",
      width: "100%",
      background: "#2563EB",
      color: "#fff",
      padding: "12px",
      border: "none",
      borderRadius: "10px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Order Now
  </button>
</Link>

    </motion.div>
    
  ))}
</div>


<div
  style={{
    marginTop: "80px",
    textAlign: "center",
  }}
>
  <h2 style={{ fontSize: "40px", color: "#FFFFFF" }}>
    ⭐ Customer Reviews
  </h2>

  <p style={{ color: "#555", fontSize: "18px" }}>
    What our customers say
  </p>

  <Swiper
  modules={[Autoplay]}
  spaceBetween={30}
  slidesPerView={1}
  centeredSlides={true}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  loop={true}
>
  <SwiperSlide>
    <div style={{ background: "#fff", padding: "25px", width: "300px", margin: "auto", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ⭐⭐⭐⭐⭐
      <p style={{ color: "#374151" }}>
        "Amazing ATS Resume! I got interview calls within a week."
      </p>
      <h4 style={{ color: "#111827" }}>
        - Rahul Sharma
      </h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div style={{ background: "#fff", padding: "25px", width: "300px", margin: "auto", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ⭐⭐⭐⭐⭐
      <p style={{ color: "#374151" }}>
        "My LinkedIn profile looks much more professional now."
      </p>
      <h4 style={{ color: "#111827" }}>
        - Priya Singh
      </h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div style={{ background: "#fff", padding: "25px", width: "300px", margin: "auto", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ⭐⭐⭐⭐⭐
      <p style={{ color: "#374151" }}>
        "Best service at an affordable price. Highly recommended!"
      </p>
      <h4 style={{ color: "#111827" }}>
        - Aman Verma
      </h4>
    </div>
  </SwiperSlide>
</Swiper>
</div>

<div
  style={{
    marginTop: "80px",
    textAlign: "center",
  }}
>
  <h2 style={{ fontSize: "40px", color: "#FFFFFF" }}>
    ⭐ Why Choose Us
  </h2>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      marginTop: "30px",
      flexWrap: "wrap",
    }}
  >
    <motion.div
     initial={{ opacity: 0, y: 30 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.08, y: -8 }}
        style={{
      width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ⚡<br />
      Fast Delivery
    </motion.div>

    <motion.div
     initial={{ opacity: 0, y: 30 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.08, y: -8 }}
        style={{
      width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ✅<br />
      ATS Friendly Resume
    </motion.div>

    <motion.div
     initial={{ opacity: 0, y: 30 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.08, y: -8 }}
        style={{
      width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      💬<br />
      24×7 Support
    </motion.div>
  </div>
</div>

<div
  style={{
    marginTop: "80px",
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  }}
>
  {[
    { number: "1000+", title: "Happy Customers" },
    { number: "24 Hr", title: "Fast Delivery" },
    { number: "98%", title: "Success Rate" },
    { number: "4.9★", title: "Customer Rating" },
  ].map((item) => (
    <div
      key={item.title}
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255,255,255,0.1)",
        width: "220px",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#22C55E",
          fontSize: "42px",
          marginBottom: "10px",
        }}
      >
        {item.number}
      </h2>

      <p
        style={{
          color: "#CBD5E1",
          fontSize: "18px",
        }}
      >
        {item.title}
      </p>
    </div>
  ))}
</div>
<div
  style={{
    marginTop: "80px",
    background: "#1F2937",
    padding: "60px 40px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.1)",
    textAlign: "center",
    maxWidth: "1100px",
    marginLeft: "auto",
    marginRight: "auto",
  }}
>
  <h2
    style={{
      fontSize: "42px",
      color: "#FFFFFF",
      marginBottom: "20px",
    }}
  >
    About Resuvia
  </h2>

  <p
    style={{
      fontSize: "19px",
      color: "#CBD5E1",
      lineHeight: "1.9",
      maxWidth: "850px",
      margin: "auto",
    }}
  >
    Resuvia helps job seekers create professional ATS-friendly resumes,
    optimize LinkedIn profiles, and build powerful Naukri profiles that
    increase interview opportunities. Our mission is to help you get hired
    faster with affordable, high-quality career services.
  </p>
</div>
<div
  style={{
    marginTop: "80px",
    maxWidth: "800px",
    marginLeft: "auto",
    marginRight: "auto",
    textAlign: "left",
  }}
>
  <h2 style={{ textAlign: "center", fontSize: "40px", color: "#FFFFFF" }}>
    ❓ Frequently Asked Questions
  </h2>

  <details style={{ marginTop: "20px", padding: "15px", background: "#fff", borderRadius: "10px" }}>
    <summary style={{ color: "#111827", fontWeight: "bold", cursor: "pointer" }}>
      <b>How long does it take?</b>
      </summary>
    <p style={{ color: "#4B5563" }}>
      Usually within 24 hours.</p>
  </details>

  <details style={{ marginTop: "15px", padding: "15px", background: "#fff", borderRadius: "10px" }}>
    <summary style={{ color: "#111827", fontWeight: "bold", cursor: "pointer" }}>
      <b>Is the resume ATS-friendly?</b>
    </summary>
    <p style={{ color: "#4B5563" }}>
      Yes, all resumes are ATS optimized.
    </p>
  </details>

  <details style={{ marginTop: "15px", padding: "15px", background: "#fff", borderRadius: "10px" }}>
    <summary style={{ color: "#111827", fontWeight: "bold", cursor: "pointer" }}>
      <b>How can I order?</b>
    </summary>
    <p style={{ color: "#4B5563" }}>
      Click the WhatsApp button and send your details.
    </p>
  </details>
</div>

<div
  style={{
    marginTop: "80px",
    padding: "50px 30px",
    borderRadius: "25px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(18px)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
    textAlign: "center",
    maxWidth: "1000px",
    marginLeft: "auto",
    marginRight: "auto",
  }}
>
  <h2
    style={{
      color: "#FFFFFF",
      fontSize: "42px",
      fontWeight: "bold",
      marginBottom: "15px",
    }}
  >
    🚀 Ready to Start Your Career?
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      fontSize: "18px",
      maxWidth: "650px",
      margin: "0 auto 30px",
      lineHeight: "1.8",
    }}
  >
    Get a Professional ATS Resume, LinkedIn Optimization and Naukri Profile
    created by experts and increase your interview chances.
  </p>

  <Link href="/order">
    <button
      style={{
        background: "#2563EB",
        color: "#fff",
        border: "none",
        borderRadius: "50px",
        padding: "16px 40px",
        fontSize: "18px",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 10px 25px rgba(37,99,235,0.4)",
      }}
    >
      🚀 Order Now
    </button>
  </Link>
</div>

<footer
  style={{
    marginTop: "80px",
    background: "rgba(2,6,23,0.85)",
backdropFilter: "blur(18px)",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    padding: "60px 30px 30px",
    color: "#CBD5E1",
    boxShadow: "0 -10px 40px rgba(37,99,235,0.12)",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "40px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >
    {/* Company */}
    <div style={{ flex: 1, minWidth: "250px" }}>
      <h2
  style={{
    color: "#fff",
    marginBottom: "15px",
    fontSize: "30px",
    fontWeight: "800",
    letterSpacing: "1px",
  }}
>
  🚀 Resuvia
</h2>

      <p style={{ lineHeight: "1.8" }}>
        Professional ATS Resume, LinkedIn Optimization &
        Naukri Profile Services.
      </p>

      <p style={{ marginTop: "15px" }}>📞 +91 918429662753</p>
      <p>📧 support@resuvia.com</p>
    </div>

    {/* Services */}
    <div style={{ minWidth: "180px" }}>
      <h3 style={{ color: "#fff" }}>Services</h3>

      <p>ATS Resume</p>
      <p>LinkedIn Profile</p>
      <p>Naukri Profile</p>
      <p>Premium Combo</p>
    </div>

    {/* Quick Links */}
    <div style={{ minWidth: "220px" }}>
      <h3 style={{ color: "#fff" }}>Quick Links</h3>

      <p><Link href="/">Home</Link></p>
      <p><Link href="/order">Order</Link></p>
      <p><Link href="/privacy">Privacy Policy</Link></p>
      <p><Link href="/terms">Terms & Conditions</Link></p>
      <p><Link href="/refund">Refund Policy</Link></p>
    </div>
  </div>

  <hr
    style={{
      margin: "35px 0",
      border: "none",
      borderTop: "1px solid rgba(255,255,255,0.1)",
    }}
  />

  <p
    style={{
      textAlign: "center",
      color: "#94A3B8",
    }}
  >
    © 2026 Resuvia. All Rights Reserved.
  </p>
</footer>
<a
  href="https://wa.me/918429662753"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#25D366",
    color: "white",
    padding: "15px 18px",
    borderRadius: "50%",
    fontSize: "28px",
    textDecoration: "none",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
    zIndex: 1000,
  }}
>
  💬
</a>

</main>
  );
}
