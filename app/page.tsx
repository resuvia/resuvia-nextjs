"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Navbar from "./components/Navbar";
export default function Home() {

  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
}, []);
  return (
    <main
    id="home"
      style={{
        background: "#f8fbff",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "80px 40px",
        textAlign: "center",
      }}
    >
      <Navbar />
      
      <h1
      className="hero"
        style={{
          fontSize: "64px",
          color: "#0f172a",
          fontWeight: "bold",
        }}
      >
        <span className="typing">
        🚀 Get Your Dream Job Faster with a Professional Resume
        </span>
      </h1>

      <p
        style={{
          fontSize: "22px",
          color: "#555",
          marginTop: "20px",
        }}
      >
        Create an ATS-friendly Resume, optimize your LinkedIn
        & Naukri profile, and increase your interview chances.
      </p>

      <p
        style={{
          color: "#2563EB",
          fontSize: "18px",
          fontWeight: "bold",
          marginTop: "10px",
        }}
      >
        Trusted by Job Seekers Across India 🇮🇳
      </p>

      <a
        href="https://wa.me/918429662753"
        style={{
          display: "inline-block",
          marginTop: "30px",
          background: "#25D366",
          color: "white",
          padding: "16px 35px",
          borderRadius: "10px",
          textDecoration: "none",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        🚀 Get Started on WhatsApp
        
      </a>

      {/* Services Section */}

<div id="services"
  style={{
    marginTop: "80px",
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
  }}
>
  <div
  data-aos="fade-up"
    style={{
      background: "#ffffff",
      padding: "30px",
      width: "250px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    }}
  >
    <h2 style={{ color: "#111827" }}>📄 ATS Resume</h2>
    <p style={{ color: "#4B5563" }}>Professional Resume for Jobs</p>
    <h3 style={{ color: "#2563EB" }}>₹399</h3>
  </div>

  <div
  data-aos="fade-up"
  data-aos-delay="150"
    style={{
      background: "#ffffff",
      padding: "30px",
      width: "250px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    }}
  >
    <h2 style={{ color: "#111827" }}>💼 LinkedIn Profile</h2>
    <p style={{ color: "#4B5563" }}>Complete LinkedIn 
     Optimization</p>
    <h3 style={{ color: "#2563EB" }}>₹599</h3>
  </div>

  <div
  data-aos="fade-up"
  data-aos-delay="300"
    style={{
      background: "#ffffff",
      padding: "30px",
      width: "250px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    }}
  >
    <h2 style={{ color: "#111827" }}>🎯 Naukri Profile</h2>
    <p style={{ color: "#4B5563" }}>Profile Setup &
     Optimization</p>
    <h3 style={{ color: "#2563EB" }}>₹499</h3>
  </div>
</div>

<div id="pricing"
  style={{
    marginTop: "80px",
    textAlign: "center",
  }}
>
  <h2
    style={{
      fontSize: "40px",
      color: "#111827",
      marginBottom: "10px",
    }}
  >
    💰 Our Pricing
  </h2>

  <p
    style={{
      fontSize: "18px",
      color: "#555",
    }}
  >
    Affordable plans for everyone
  </p>
</div>

<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    marginTop: "40px",
    flexWrap: "wrap",
  }}
>
  <div
  className="price-card" 
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
  }}
   data-aos="zoom-in"
  style={{ background: "#fff", padding: "25px", width: "250px", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
    <h3 style={{ color: "#111827" }}>📄 ATS Resume</h3>
    <p style={{ color: "#4B5563" }}>Professional Resume</p>
    <h2 style={{ color: "#2563EB" }}>₹399</h2>
    <a
    className="glow-btn"

  href="https://wa.me/918429662753?text=Hi%20I%20want%20to%20order%20ATS%20Resume"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "15px",
    background: "#2563EB",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "18px",
    boxShadow: "0 8px 20px rgba(37,99,235,0.3)",
  }}
>
  Order Now
</a>
  </div>

  <div
  className="price-card"
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
  }}
   data-aos="zoom-in"
  data-aos-delay="150"
   style={{ background: "#fff", padding: "25px", width: "250px", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
    <h3 style={{ color: "#111827" }}>💼 LinkedIn Profile</h3>
    <p style={{ color: "#4B5563" }}>Complete LinkedIn 
     Optimization</p>
    <h2 style={{ color: "#2563EB" }}>₹599</h2>
    <a
    className="glow-btn"

  href="https://wa.me/918429662753?text=Hi%20I%20want%20to%20order%20LinkedIn%20Profile"
  style={{
    display: "inline-block",
    marginTop: "15px",
    background: "#2563EB",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  }}
>
  Order Now
</a>
  </div>

  <div
  className="price-card"
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
  }}
  data-aos="zoom-in"
  data-aos-delay="300"
  style={{ background: "#fff", padding: "25px", width: "250px", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
    <h3 style={{ color: "#111827" }}>🎯 Naukri Profile</h3>
    <p style={{ color: "#4B5563" }}>Profile Setup & Optimization</p>
    <h2 style={{ color: "#2563EB" }}>₹499</h2>
    <a
    className="glow-btn"
    
  href="https://wa.me/918429662753?text=Hi%20I%20want%20to%20order%20Naukri%20Profile"
  style={{
    display: "inline-block",
    marginTop: "15px",
    background: "#2563EB",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  }}
>
  Order Now
</a>
  </div>
</div>

<div
  style={{
    marginTop: "80px",
    textAlign: "center",
  }}
>
  <h2 style={{ fontSize: "40px", color: "#111827" }}>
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
  <h2 style={{ fontSize: "40px", color: "#111827" }}>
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
    <div style={{ width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ⚡<br />
      Fast Delivery
    </div>

    <div style={{ width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      ✅<br />
      ATS Friendly Resume
    </div>

    <div style={{ width: "220px", padding: "20px", background: "#fff",color: "#111827", borderRadius: "12px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
      💬<br />
      24×7 Support
    </div>
  </div>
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
  <h2 style={{ textAlign: "center", fontSize: "40px", color: "#111827" }}>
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
  id="contact"
  style={{
    marginTop: "80px",
    textAlign: "center",
    background: "#111827",
    color: "white",
    padding: "50px",
    borderRadius: "15px",
  }}
>
  <h2>📞 Contact Us</h2>

  <p>Phone: +91 918429662753</p>

  <p>Email: support@resuvia.com</p>

  <a
    href="https://wa.me/918429662753"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      color: "white",
      textDecoration: "none",
      fontWeight: "bold",
    }}
  >
    WhatsApp Us
  </a>
</div>

<footer
  style={{
    background: "#0F172A",
    color: "white",
    textAlign: "center",
    padding: "25px",
    marginTop: "60px",
  }}
>
  <h3>🚀 Resuvia</h3>

  <p>Professional Resume & Career Services</p>

  <p>📞 +91 918429662753</p>

  <p>📧 support@resuvia.com</p>

  <p style={{ marginTop: "20px", color: "#94A3B8" }}>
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