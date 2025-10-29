/***jaybee***/
import React, { useContext, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom"; // Import useParams
import { ContextJ } from "../../context/Store";
import "./orderPayment.css";
import { toast } from "react-toastify";
/***jaybee***/
import { IsAuthorised } from "../../utils/IsAuthorised";
import { finalPrice, itemPic } from "../../utils/price";

const OrderPayment = () => {
  const { id } = useParams(); // Get item ID from URL
  /***jaybee***/
  // id = "cart" -> checkout the whole cart, otherwise buy now for one item
  const { item, createOrder, cart, checkoutCart } = useContext(ContextJ);
  const canSee = IsAuthorised();
  const [searchParams] = useSearchParams();
  const qty = Math.min(10, Math.max(1, parseInt(searchParams.get("qty")) || 1));
  const isCart = id === "cart";
  const [placing, setPlacing] = useState(false);

  const [formData, setFormData] = useState({
    /***jaybee***/
    paymentMode: "cod",
    shippingAddress: "",
    landmark: "",
    city: "",
    postalCode: "",
    /***jaybee***/
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevInput) => ({ ...prevInput, [name]: value }));
  };

  /***jaybee***/
  // what is being ordered, for the summary
  const selectedItem = Array.isArray(item) ? item.find((i) => i._id === id) : null;
  const lines = isCart
    ? cart.map((c) => ({ ...c.item, quantity: c.quantity }))
    : selectedItem
    ? [{ ...selectedItem, quantity: qty }]
    : [];
  const total = lines.reduce((sum, l) => sum + finalPrice(l) * l.quantity, 0);

  const handleOrder = async (e) => {
    /***jaybee***/
    e.preventDefault();
    if (placing) return;
    setPlacing(true);
    if (isCart) {
      await checkoutCart(formData);
    } else if (selectedItem) {
      await createOrder(selectedItem._id, { ...formData, quantity: qty });
    } else {
      toast.error("Item not found.");
    }
    setPlacing(false);
  };

  /***jaybee***/
  if (!canSee) return null;
  if (lines.length === 0) {
    return (
      <div className="order-payment-container">
        <h2>{isCart ? "Your cart is empty" : "Item not found"}</h2>
        <Link to="/usershop" className="order-back-link">
          Go to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="order-payment-container">
      {/***jaybee***/}
      <h2>Checkout</h2>
      <div className="item-order order-summary">
        <h3>Order summary</h3>
        {lines.map((l) => (
          <div className="order-line" key={l._id}>
            <img src={itemPic(l)} alt={l.itemTitle} />
            <div className="order-line-info">
              <p>{l.itemTitle}</p>
              <span>
                ₹ {finalPrice(l)} x {l.quantity}
              </span>
            </div>
            <strong>₹ {finalPrice(l) * l.quantity}</strong>
          </div>
        ))}
        <div className="order-total">
          <span>Total</span>
          <strong>₹ {total}</strong>
        </div>
      </div>

      <h2>Address Details</h2>
      <div className="item-order">
        {/***jaybee***/}
        <form id="checkout-form" onSubmit={handleOrder}>
          {/* only cash on delivery for now, online payment later */}
          <div className="cod-note">
            Payment: <strong>Cash on Delivery</strong> - pay when your order
            arrives
          </div>

          <input
            type="text"
            placeholder="Shipping Address"
            name="shippingAddress"
            /***jaybee***/
            value={formData.shippingAddress}
            required
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="Landmark"
            name="landmark"
            /***jaybee***/
            value={formData.landmark}
            required
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="City"
            name="city"
            /***jaybee***/
            value={formData.city}
            required
            onChange={handleChange}
          />
          <input
            /***jaybee***/
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Postal Code (6 digits)"
            name="postalCode"
            value={formData.postalCode}
            required
            onChange={handleChange}
          />
          {/***jaybee***/}
          <input
            type="tel"
            placeholder="Phone number (for delivery)"
            name="phone"
            value={formData.phone}
            required
            onChange={handleChange}
          />
        </form>

        {/***jaybee***/}
        <button
          type="submit"
          form="checkout-form"
          className="orderbuy-now-btn"
          disabled={placing}
        >
          {placing ? "Placing order..." : `Place Order - ₹ ${total}`}
        </button>
      </div>
    </div>
  );
};

export default OrderPayment;
