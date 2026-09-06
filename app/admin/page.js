"use client";

import { useEffect, useState } from "react";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

export default function AdminPage() {
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
    try {
      const [ordersRes, messagesRes] = await Promise.all([
        fetch("/api/preorder").then((r) => r.json()),
        fetch("/api/contact").then((r) => r.json()),
      ]);
      setOrders(ordersRes.orders || []);
      setMessages(messagesRes.messages || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="admin-wrap">
      <h1 className="admin-title">Rice n Smoke — Admin</h1>

      <div className="admin-tabs">
        <button
          className={`tab ${tab === "orders" ? "active" : ""}`}
          onClick={() => setTab("orders")}
        >
          Pre-Orders ({orders.length})
        </button>
        <button
          className={`tab ${tab === "messages" ? "active" : ""}`}
          onClick={() => setTab("messages")}
        >
          Messages ({messages.length})
        </button>
        <button className="tab" onClick={loadData}>
          ⟳ Refresh
        </button>
      </div>

      <div className="admin-table-wrap">
        {loading ? (
          <div className="admin-empty">Loading...</div>
        ) : tab === "orders" ? (
          orders.length === 0 ? (
            <div className="admin-empty">Abhi tak koi pre-order nahi aaya.</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Item</th>
                  <th>Preferred Time</th>
                  <th>Notes</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>{o.id}</td>
                    <td>{o.name}</td>
                    <td>{o.phone}</td>
                    <td>{o.item}</td>
                    <td>{o.time ? formatDate(o.time) : "—"}</td>
                    <td>{o.notes || "—"}</td>
                    <td>{formatDate(o.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        ) : messages.length === 0 ? (
          <div className="admin-empty">Abhi tak koi message nahi aaya.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Received</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m.id}>
                  <td>{m.id}</td>
                  <td>{m.name}</td>
                  <td>{m.phone}</td>
                  <td>{m.message}</td>
                  <td>{formatDate(m.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
