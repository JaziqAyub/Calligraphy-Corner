/***jaybee***/
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ContextJ } from "../../context/Store";
import { IsAuthorised } from "../../utils/IsAuthorised";
import { finalPrice, itemPic } from "../../utils/price";
import "./Cart.css";

const Cart = () => {
  const canSee = IsAuthorised();
  const { cart, updateCartItem, removeFromCart } = useContext(ContextJ);
  const navigate = useNavigate();

  if (!canSee) return null;

  const count = cart.reduce((sum, c) => sum + c.quantity, 0);
  const total = cart.reduce((sum, c) => sum + finalPrice(c.item) * c.quantity, 0);

  return (
    <div className="cart-page">
      <div className="page-hero">
        <p>Your Cart</p>
        <span>
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="page-empty">
          <p>Your cart is empty.</p>
          <Link to="/usershop">Browse the shop</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-list">
            {cart.map((c) => (
              <div className="cart-row" key={c.item._id}>
                <Link to={`/item/description/${c.item._id}`}>
                  <img src={itemPic(c.item)} alt={c.item.itemTitle} />
                </Link>
                <div className="cart-info">
                  <Link to={`/item/description/${c.item._id}`}>
                    <h3>{c.item.itemTitle}</h3>
                  </Link>
                  <p>
                    ₹ {finalPrice(c.item)}
                    {c.item.discount > 0 && (
                      <span className="cart-old">₹ {c.item.itemCost}</span>
                    )}
                  </p>
                  <div className="qty-picker">
                    <button
                      aria-label="Less"
                      disabled={c.quantity <= 1}
                      onClick={() => updateCartItem(c.item._id, c.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{c.quantity}</span>
                    <button
                      aria-label="More"
                      disabled={c.quantity >= 10}
                      onClick={() => updateCartItem(c.item._id, c.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-right">
                  <strong>₹ {finalPrice(c.item) * c.quantity}</strong>
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(c.item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Summary</h3>
            <div className="cart-sum-line">
              <span>Items ({count})</span>
              <span>₹ {total}</span>
            </div>
            <div className="cart-sum-line">
              <span>Payment</span>
              <span>Cash on Delivery</span>
            </div>
            <div className="cart-sum-total">
              <span>Total</span>
              <strong>₹ {total}</strong>
            </div>
            <button className="page-btn cart-checkout" onClick={() => navigate("/order/payment/cart")}>
              Checkout
            </button>
            <Link to="/usershop" className="cart-continue">
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
