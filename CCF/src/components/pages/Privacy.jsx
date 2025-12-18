/***jaybee***/
import React from "react";
import { Link } from "react-router-dom";
import "./Policy.css";

const Privacy = () => {
  return (
    <div className="policy-page">
      <div className="page-hero">
        <p>Privacy Policy</p>
        <span>How we use the details you share with us</span>
      </div>

      <div className="policy-content">
        <h3>What we collect</h3>
        <p>
          When you create an account we save your name, email and password (the
          password is stored encrypted, we can never see it). When you place an
          order we save your delivery address, phone number and what you
          ordered.
        </p>

        <h3>Why we collect it</h3>
        <p>
          Only to run the shop: to make and deliver your order, to call you about
          the delivery, to send you order and password reset mails, and to
          answer messages you send us from the contact page.
        </p>

        <h3>Who we share it with</h3>
        <p>
          We don't sell or share your details with anyone for marketing. Your
          address and phone number are only given to the courier delivering your
          order.
        </p>

        <h3>Cookies</h3>
        <p>
          We use one cookie to keep you logged in. No tracking or advertising
          cookies.
        </p>

        <h3>Your account</h3>
        <p>
          You can change your password or delete your account any time from{" "}
          <Link to="/user/secureprofile">My Account</Link>. Order records are
          kept for our accounts even after the account is deleted.
        </p>

        <h3>Questions</h3>
        <p>
          Write to us from the <Link to="/contact">contact page</Link> and we'll
          get back to you.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
