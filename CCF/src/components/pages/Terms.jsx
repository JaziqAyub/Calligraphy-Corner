/***jaybee***/
import React from "react";
import { Link } from "react-router-dom";
import "./Policy.css";

const Terms = () => {
  return (
    <div className="policy-page">
      <div className="page-hero">
        <p>Terms & Conditions</p>
        <span>Please read these before placing an order</span>
      </div>

      <div className="policy-content">
        <h3>Handmade pieces</h3>
        <p>
          Every piece is handmade, so small differences in colour, strokes and
          finish from the pictures are normal and part of what makes each piece
          unique.
        </p>

        <h3>Prices & payment</h3>
        <p>
          All prices are in Indian Rupees (₹). Right now we only take Cash on
          Delivery - you pay the delivery person when your order arrives.
        </p>

        <h3>Orders & cancellation</h3>
        <p>
          You can cancel an order from <Link to="/my/orders">My Orders</Link>{" "}
          until it is shipped. Once shipped it can't be cancelled from the site.
          Custom orders made to your words or design can't be cancelled after we
          start working on them.
        </p>

        <h3>Delivery</h3>
        <p>
          Delivery time depends on the piece and your location. We'll keep you
          updated on your order status in My Orders.
        </p>

        <h3>Damaged items</h3>
        <p>
          If your piece arrives damaged, message us from the{" "}
          <Link to="/contact">contact page</Link> with photos within 2 days of
          delivery and we'll sort it out with you.
        </p>

        <h3>Your account</h3>
        <p>
          Keep your password safe. You are responsible for orders placed from
          your account.
        </p>
      </div>
    </div>
  );
};

export default Terms;
