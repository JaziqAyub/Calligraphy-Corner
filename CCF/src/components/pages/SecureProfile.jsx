/***jaybee***/
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "./SecureProfile.css";
import { ContextJ } from "../../context/Store";

import { IsAuthorised } from "../../utils/IsAuthorised";

export const SecureProfile = () => {
  /***jaybee***/
  const canSee = IsAuthorised(); //THIS IS CALLED CUSTOM HOOK
  const { user, cart, handleLogout, changePassword } = useContext(ContextJ);
  const [passForm, setPassForm] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPassForm((prev) => ({ ...prev, [name]: value }));
  };

  if (!canSee) return null;

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const memberSince = user.createdOn
    ? new Date(user.createdOn).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="account-page">
      <div className="account-hero">
        <p>My Account</p>
        <span>Hi {user.username}, good to see you.</span>
      </div>

      <div className="account-content">
        <div className="account-links">
          <Link to="/my/orders" className="account-card">
            <h3>My Orders</h3>
            <p>Track or cancel your orders</p>
          </Link>
          <Link to="/cart" className="account-card">
            <h3>Cart {cartCount > 0 && `(${cartCount})`}</h3>
            <p>Items waiting for checkout</p>
          </Link>
          <Link to="/usershop" className="account-card">
            <h3>Shop</h3>
            <p>See all our calligraphy pieces</p>
          </Link>
        </div>

        <div className="account-grid">
          <div className="account-box">
            <h3>Details</h3>
            <p>
              <strong>Name:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            {memberSince && (
              <p>
                <strong>Member since:</strong> {memberSince}
              </p>
            )}
            <div className="account-actions">
              <button className="account-logout" onClick={handleLogout}>
                Logout
              </button>
              <Link to={`/user/delete/${user._id}`} className="account-delete">
                Delete account
              </Link>
            </div>
          </div>

          <div className="account-box">
            <h3>Change password</h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const done = await changePassword(passForm);
                if (done) setPassForm({ oldPass: "", newPass: "", confirmPass: "" });
              }}
            >
              <input
                type="password"
                name="oldPass"
                placeholder="Current password"
                value={passForm.oldPass}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="newPass"
                placeholder="New password (min 6 characters)"
                value={passForm.newPass}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="confirmPass"
                placeholder="Confirm new password"
                value={passForm.confirmPass}
                onChange={handleChange}
                required
              />
              <button type="submit" className="account-save">
                Update password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
