/***jaybee***/
// green band on top of every admin page (same green as the homepage hero)
// title + one line under it, optional main button, and links between the admin pages
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Admin.css";

const AdminTop = ({ title, fact, action }) => {
  const { pathname } = useLocation();
  // change picture page belongs to items
  const itemsPage = pathname === "/adminshop" || pathname === "/admin/upload";

  return (
    <div className="adm-top">
      <div className="adm-wrap">
        <div className="adm-top-row">
          <div>
            <h1>{title}</h1>
            {fact && <p>{fact}</p>}
          </div>
          {action && (
            <button className="adm-btn adm-btn--amber" onClick={action.onClick}>
              {action.label}
            </button>
          )}
        </div>
        <nav className="adm-tabs" aria-label="Admin pages">
          <NavLink to="/admin/profile" end>
            Overview
          </NavLink>
          <NavLink
            to="/adminshop"
            className={itemsPage ? "active" : undefined}
            aria-current={itemsPage ? "page" : undefined}
          >
            Items
          </NavLink>
          <NavLink to="/admin/orders">Orders</NavLink>
        </nav>
      </div>
    </div>
  );
};

export default AdminTop;
