"use client";

import { useState } from "react";
import { menuTabs, menuItems } from "@/lib/menuData";

export default function Menu() {
  const [active, setActive] = useState("pizza");

  return (
    <section className="menu-sec" id="menu">
      <div className="menu-head">
        <div>
          <span className="label">✦ What We Make</span>
          <h2 className="heading">Our Menu</h2>
        </div>
        <div className="tabs">
          {menuTabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${active === tab.key ? "active" : ""}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {menuTabs.map((tab) => (
        <div
          key={tab.key}
          className={`tab-pane ${active === tab.key ? "active" : ""}`}
          id={`tab-${tab.key}`}
        >
          {menuItems[tab.key].map((item) => (
            <div className="mc" key={item.name}>
              <div className="mc-top">
                <span className="mc-emoji">{item.emoji}</span>
                <span className={`badge badge-${item.badgeType}`}>{item.badge}</span>
              </div>
              <div className="mc-name">{item.name}</div>
              <div className="mc-desc">{item.desc}</div>
              <div className="mc-foot">
                <span className="mc-price">Pre-Order</span>
                {tab.key === "specials" && item.name === "Bulk / Dawat Orders" ? (
                  <a
                    href="https://www.instagram.com/ricensmoke_"
                    target="_blank"
                    rel="noreferrer"
                    className="mc-link"
                  >
                    DM →
                  </a>
                ) : (
                  <a href="#preorder" className="mc-link">
                    Order →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
