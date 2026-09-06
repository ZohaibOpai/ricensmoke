"use client";

import { useState } from "react";
import { useToast } from "./ToastProvider";

const contactItems = [
  {
    icon: "📱",
    lbl: "Instagram (Fastest)",
    val: (
      <>
        @ricensmoke_
        <br />
        DM karo — hum fast reply karte hain!
      </>
    ),
  },
  {
    icon: "💬",
    lbl: "WhatsApp Orders",
    val: (
      <>
        Apna number yahan add karein
        <br />
        Orders, queries, sab kuch yahan
      </>
    ),
  },
  {
    icon: "🕐",
    lbl: "Order Timings",
    val: (
      <>
        Pre-orders: 24 hrs advance preferred
        <br />
        Same-day: Subject to availability
      </>
    ),
  },
  {
    icon: "📍",
    lbl: "Location",
    val: (
      <>
        Home-based kitchen
        <br />
        Apna city/area yahan add karein
      </>
    ),
  },
];

const initialForm = { name: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const showToast = useToast();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Naam likhein";
    if (!form.phone.trim()) errs.phone = "Number likhein";
    if (!form.message.trim()) errs.message = "Message likhein";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        showToast({
          title: "Message bhej diya! 🙌",
          message: "Hum jald reply karein ge.",
          type: "success",
        });
        setForm(initialForm);
      } else {
        showToast({ title: "Bhej nahi saka", message: data.error, type: "error" });
      }
    } catch {
      showToast({
        title: "Network error",
        message: "Internet check karein aur dobara try karein.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="c-left reveal">
        <span className="label">✦ Reach Us</span>
        <h2 className="heading">
          Let&apos;s Talk
          <br />
          Food!
        </h2>
        {contactItems.map((c, i) => (
          <div
            className="c-item"
            key={c.lbl}
            style={i === contactItems.length - 1 ? { border: "none" } : {}}
          >
            <div className="c-icon">{c.icon}</div>
            <div>
              <div className="c-lbl">{c.lbl}</div>
              <div className="c-val">{c.val}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="c-right reveal">
        <span className="label">✦ Send a Message</span>
        <h2 className="heading" style={{ fontSize: "1.9rem", marginBottom: "2rem" }}>
          Quick Inquiry
        </h2>

        <form onSubmit={handleSubmit}>
          <div className={`field ${errors.name ? "field-error" : ""}`}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Aap ka naam"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <span className="field-error-text">{errors.name}</span>}
          </div>

          <div className={`field ${errors.phone ? "field-error" : ""}`}>
            <label>Phone / WhatsApp</label>
            <input
              type="tel"
              name="phone"
              placeholder="+92 300 0000000"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="field-error-text">{errors.phone}</span>}
          </div>

          <div className={`field ${errors.message ? "field-error" : ""}`}>
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Koi sawaal, order ya feedback? Likh dein..."
              value={form.message}
              onChange={handleChange}
            />
            {errors.message && <span className="field-error-text">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-orange" disabled={loading}>
            {loading && <span className="spinner" />}
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="c-note">
          <p>
            Fastest way to reach us 👉{" "}
            <a href="https://www.instagram.com/ricensmoke_" target="_blank" rel="noreferrer">
              @ricensmoke_ on Instagram
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
