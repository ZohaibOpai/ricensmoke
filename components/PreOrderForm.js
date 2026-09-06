"use client";

import { useState } from "react";
import { allMenuNames } from "@/lib/menuData";
import { useToast } from "./ToastProvider";

const steps = [
  { num: 1, text: "Form bharo ya DM karo" },
  { num: 2, text: "Time confirm karo" },
  { num: 3, text: "Fresh food enjoy karo 🔥" },
];

const initialForm = { name: "", phone: "", item: "", time: "", notes: "" };

export default function PreOrderForm() {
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
    if (!form.name.trim()) errs.name = "Naam likhna zaroori hai";
    if (!form.phone.trim()) errs.phone = "Phone / WhatsApp number likhein";
    if (!form.item) errs.item = "Item choose karein";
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
      const res = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        showToast({
          title: `Order #${data.orderId} confirm! 🔥`,
          message: "Shukriya! Hum jald aap se contact karein ge.",
          type: "success",
        });
        setForm(initialForm);
      } else {
        showToast({ title: "Order nahi ho saka", message: data.error, type: "error" });
      }
    } catch (err) {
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
    <div className="preorder" id="preorder">
      <div className="preorder-left reveal">
        <span className="label">✦ Place Your Order</span>
        <h2 className="po-title">
          Pre-Orders Are
          <br />
          <span>Always Welcome!</span>
        </h2>
        <p className="po-desc">
          Ghar baitha order karo, fresh banega, aur garam milega. No preservatives, no shortcuts —
          just real food made to order, every single time.
        </p>
        <div className="po-steps">
          {steps.map((s) => (
            <div className="step" key={s.num}>
              <div className="step-num">{s.num}</div>
              <span className="step-text">{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      <form className="po-form reveal" onSubmit={handleSubmit}>
        <div className="po-form-title">Place a Pre-Order</div>
        <div className="po-form-sub">Ya seedha Instagram pe DM karo @ricensmoke_</div>

        <div className={`field ${errors.name ? "field-error" : ""}`}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Apna naam likho"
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

        <div className={`field ${errors.item ? "field-error" : ""}`}>
          <label>What would you like?</label>
          <select name="item" value={form.item} onChange={handleChange}>
            <option value="">-- Item choose karein --</option>
            {allMenuNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option>Other (mention below)</option>
          </select>
          {errors.item && <span className="field-error-text">{errors.item}</span>}
        </div>

        <div className="field">
          <label>Preferred Time / Date</label>
          <input type="datetime-local" name="time" value={form.time} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Special Instructions</label>
          <textarea
            name="notes"
            placeholder="Spice level, extra cheese, koi bhi request..."
            value={form.notes}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-orange"
          style={{ width: "100%", textAlign: "center" }}
          disabled={loading}
        >
          {loading && <span className="spinner" />}
          {loading ? "Sending..." : "Send Pre-Order Request"}
        </button>
      </form>
    </div>
  );
}
