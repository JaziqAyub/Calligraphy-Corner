/***jaybee***/
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ContextJ } from "../../context/Store";
import { IsAuthorised } from "../../utils/IsAuthorised";
import { orderDate, orderItems, orderNo, statusLabel } from "../../utils/order";
import "./Orders.css";

const MyOrders = () => {
  const canSee = IsAuthorised();
  const { fetchMyOrders, cancelOrder } = useContext(ContextJ);
  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!canSee) return;
    fetchMyOrders().then((data) => {
      setOrders(data);
      setLoaded(true);
    });
  }, [canSee, fetchMyOrders]);

  const handleCancel = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;
    const done = await cancelOrder(orderId);
    if (done) {
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, orderStatus: "cancelled" } : o))
      );
    }
  };

  if (!canSee) return null;

  return (
    <div className="orders-page">
      <div className="page-hero">
        <p>My Orders</p>
        <span>Track your orders, cancel while they are not shipped yet</span>
      </div>

      <div className="orders-content">
        {!loaded ? (
          <p className="page-empty">Loading your orders...</p>
        ) : orders.length === 0 ? (
          <div className="page-empty">
            <p>You haven't ordered anything yet.</p>
            <Link to="/usershop">Start shopping</Link>
          </div>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-card-head">
                <div>
                  <strong>Order {orderNo(order._id)}</strong>
                  <span>{orderDate(order.createdOn)}</span>
                </div>
                <span className={`status-chip ${order.orderStatus}`}>
                  {statusLabel[order.orderStatus]}
                </span>
              </div>

              <div className="order-card-items">
                {orderItems(order).map((i) => (
                  <div className="order-card-item" key={i.item}>
                    {i.picUrl && <img src={i.picUrl} alt={i.itemTitle} />}
                    <span>
                      {i.itemTitle} x {i.quantity}
                    </span>
                    <span>₹ {i.price * i.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="order-card-foot">
                <span>
                  Total <strong>₹ {order.orderCost}</strong> (Cash on Delivery)
                </span>
                <div className="order-card-actions">
                  <Link to={`/payment/${order._id}`}>Details</Link>
                  {order.orderStatus === "pending" && (
                    <button onClick={() => handleCancel(order._id)}>Cancel</button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyOrders;
