/***jaybee***/
import React, { useContext, useEffect, useState } from "react";
import { ContextJ } from "../../context/Store";
import { IsAuthorised } from "../../utils/IsAuthorised";
import { orderDate, orderItems, orderNo, statusLabel } from "../../utils/order";
import "./Orders.css";
import AdminTop from "../admin/AdminTop";

// admin - all orders, change status as they move (placed -> shipped -> delivered)
const AdminOrders = () => {
  const canSee = IsAuthorised(true);
  const { fetchAllOrders, updateOrderStatus } = useContext(ContextJ);
  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!canSee) return;
    fetchAllOrders().then((data) => {
      setOrders(data);
      setLoaded(true);
    });
  }, [canSee, fetchAllOrders]);

  const handleStatus = async (orderId, status) => {
    const updated = await updateOrderStatus(orderId, status);
    if (updated) {
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, orderStatus: status } : o))
      );
    }
  };

  if (!canSee) return null;

  const shown = filter === "all" ? orders : orders.filter((o) => o.orderStatus === filter);
  const pendingCount = orders.filter((o) => o.orderStatus === "pending").length;
  const countOf = (s) => (s === "all" ? orders.length : orders.filter((o) => o.orderStatus === s).length);

  // same green band and tabs as the other admin pages
  return (
    <div className="orders-page adm">
      <AdminTop
        title="Orders"
        fact={
          loaded
            ? `${orders.length} total, ${pendingCount} waiting to be shipped`
            : "Loading orders..."
        }
      />

      <div className="adm-wrap adm-section">
        <div className="adm-toolbar">
          <div className="adm-chips" role="group" aria-label="Filter by status">
            {["all", "pending", "inTransit", "completed", "cancelled"].map((s) => (
              <button
                key={s}
                className={filter === s ? "adm-chip active" : "adm-chip"}
                aria-pressed={filter === s}
                onClick={() => setFilter(s)}
              >
                {s === "all" ? "All" : statusLabel[s]} <em>{countOf(s)}</em>
              </button>
            ))}
          </div>
        </div>

        {!loaded ? (
          <p className="adm-empty">Loading orders...</p>
        ) : shown.length === 0 ? (
          <div className="adm-card">
            <p className="adm-empty">
              {orders.length === 0
                ? "No orders yet. New orders show up here as soon as a customer checks out."
                : "No orders with this status."}
            </p>
          </div>
        ) : (
          <div className="adm-orders">
          {shown.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-card-head">
                <div>
                  <strong>Order {orderNo(order._id)}</strong>
                  <span>{orderDate(order.createdOn)}</span>
                </div>
                <select
                  className={`status-select ${order.orderStatus}`}
                  aria-label={`Status of order ${orderNo(order._id)}`}
                  value={order.orderStatus}
                  onChange={(e) => handleStatus(order._id, e.target.value)}
                >
                  {Object.keys(statusLabel).map((s) => (
                    <option key={s} value={s}>
                      {statusLabel[s]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="order-card-customer">
                <div>
                  <strong>
                    {order.customer ? order.customer.username : "Deleted user"}
                  </strong>
                  {order.customer && <span>{order.customer.email}</span>}
                  {order.phone && (
                    <a href={`tel:${order.phone}`}>{order.phone}</a>
                  )}
                </div>
                <p>
                  {order.shippingAddress}, {order.landmark}, {order.city} -{" "}
                  {order.postalCode}
                </p>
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
                  Collect <strong>₹ {order.orderCost}</strong> (Cash on Delivery)
                </span>
              </div>
            </div>
          ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
