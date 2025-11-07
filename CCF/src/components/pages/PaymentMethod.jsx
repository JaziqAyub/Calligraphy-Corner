/***jaybee***/
import React, { useContext, useEffect, useState } from "react";
import { ContextJ } from "../../context/Store";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./PaymentMethod.css"; // Import CSS file
/***jaybee***/
import { FaCheckCircle } from "react-icons/fa";
import { IsAuthorised } from "../../utils/IsAuthorised";
import { orderDate, orderItems, orderNo, statusLabel } from "../../utils/order";

/***jaybee***/
// order confirmation - card/upi form removed, only cash on delivery for now
const PaymentMethod = () => {
  const { orderId } = useParams();
  const { cancelOrder, getOrderById } = useContext(ContextJ);
  const navigate = useNavigate();
  const canSee = IsAuthorised();
  const [order, setOrder] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!canSee) return;
    getOrderById(orderId).then((data) => {
      setOrder(data);
      setLoaded(true);
    });
  }, [canSee, orderId, getOrderById]);

  if (!canSee) return null;
  if (!loaded) return <div className="payment-container">Loading...</div>;
  if (!order) {
    return (
      <div className="payment-container">
        <div className="payment-box">
          <h2 className="payment-title">Order not found</h2>
          <Link to="/my/orders">See my orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-box">
        <FaCheckCircle className="payment-tick" />
        <h2 className="payment-title">
          {order.orderStatus === "cancelled" ? "Order cancelled" : "Order placed!"}
        </h2>
        <p className="payment-sub">
          Order {orderNo(order._id)} - {orderDate(order.createdOn)}
        </p>

        <div className="payment-items">
          {orderItems(order).map((i) => (
            <div className="payment-line" key={i.item}>
              <span>
                {i.itemTitle} x {i.quantity}
              </span>
              <span>₹ {i.price * i.quantity}</span>
            </div>
          ))}
          <div className="payment-line payment-total">
            <span>Total</span>
            <span>₹ {order.orderCost}</span>
          </div>
        </div>

        {order.orderStatus !== "cancelled" && (
          <div className="payment-cod">
            Pay <strong>₹ {order.orderCost}</strong> in cash when your order is
            delivered.
          </div>
        )}

        <div className="payment-address">
          <strong>Delivering to</strong>
          <p>
            {order.shippingAddress}, {order.landmark}, {order.city} -{" "}
            {order.postalCode}
          </p>
          {order.phone && <p>Phone: {order.phone}</p>}
          <p>
            Status: <strong>{statusLabel[order.orderStatus]}</strong>
          </p>
        </div>

        {/* Payment Actions */}
        <div className="payment-buttons">
          <button className="pay-now" onClick={() => navigate("/my/orders")}>
            My Orders
          </button>
          <button className="continue-shop" onClick={() => navigate("/usershop")}>
            Continue Shopping
          </button>
          {order.orderStatus === "pending" && (
            <button
              className="cancel-order"
              onClick={async () => {
                if (!window.confirm("Cancel this order?")) return;
                const done = await cancelOrder(order._id);
                if (done) setOrder({ ...order, orderStatus: "cancelled" });
              }}
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;