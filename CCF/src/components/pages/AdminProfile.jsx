import React, { useContext, useEffect, useState } from "react";
import "./AdminProfile.css";
import { ContextJ } from "../../context/Store";
import CreateItem from "../molecules/CreateItem";
// import Shop from "./Shop";
/***jaybee***/
import { Link, useSearchParams } from "react-router-dom";
import { IsAuthorised } from "../../utils/IsAuthorised";
import AdminTop from "../admin/AdminTop";
import { finalPrice, itemPic } from "../../utils/price";
import { orderDate, orderNo, statusLabel } from "../../utils/order";
import logo from "../../assets/logo.png";

const UserProfile = () => {
  /***jaybee***/
  const { user, fetchAllOrders } = useContext(ContextJ);
  // console.log(user);
  /***jaybee***/
  // products page opens this page with ?add=1 to show the add form straight away
  const [searchParams] = useSearchParams();
  const [showForm, setShowForm] = useState(searchParams.get("add") === "1");
  // const [showUploadForm, setShowUploadForm] = useState(false);
  /***jaybee***/
  // only admin can open this page
  const canSee = IsAuthorised(true);
  const [orders, setOrders] = useState([]);
  const [ordersLoaded, setOrdersLoaded] = useState(false);

  useEffect(() => {
    if (!canSee) return;
    fetchAllOrders().then((data) => {
      setOrders(data || []);
      setOrdersLoaded(true);
    });
  }, [canSee, fetchAllOrders]);

  if (!canSee) return null;

  /***jaybee***/
  // numbers for the overview, all from the real items and orders
  const items = user.items || [];
  const toShip = orders.filter((o) => o.orderStatus === "pending").length;
  const onTheWay = orders.filter((o) => o.orderStatus === "inTransit").length;
  const delivered = orders
    .filter((o) => o.orderStatus === "completed")
    .reduce((sum, o) => sum + (o.orderCost || 0), 0);
  const latestOrders = [...orders]
    .sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn))
    .slice(0, 5);
  const newestItems = [...items]
    .sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn))
    .slice(0, 4);

  const fact = ordersLoaded
    ? `${items.length} ${items.length === 1 ? "item" : "items"} in the shop, ${toShip} ${
        toShip === 1 ? "order" : "orders"
      } to ship`
    : `${items.length} ${items.length === 1 ? "item" : "items"} in the shop`;

  return (
    <div className="adm">
      <AdminTop
        title={showForm ? "Add an item" : `Hello, ${user.username}`}
        fact={showForm ? "It shows in the shop once you save it and add a picture" : fact}
        action={showForm ? null : { label: "Add an item", onClick: () => setShowForm(true) }}
      />

      <div className="adm-wrap adm-section">
        {showForm ? (
          <CreateItem
            setShowForm={setShowForm}
            // showUploadForm={showUploadForm}
            // setShowUploadForm={setShowUploadForm}
          />
        ) : (
          <>
            <div className="adm-stats">
              <p className="adm-stat">
                <span>Items in the shop</span>
                <strong>{items.length}</strong>
              </p>
              <p className={toShip > 0 ? "adm-stat adm-stat--todo" : "adm-stat"}>
                <span>Orders to ship</span>
                <strong>{ordersLoaded ? toShip : "-"}</strong>
              </p>
              <p className="adm-stat">
                <span>Orders on the way</span>
                <strong>{ordersLoaded ? onTheWay : "-"}</strong>
              </p>
              <p className="adm-stat">
                <span>Delivered sales</span>
                <strong>
                  {ordersLoaded ? `₹ ${delivered.toLocaleString("en-IN")}` : "-"}
                </strong>
              </p>
            </div>

            <div className="adm-stack">
              <section className="adm-card">
                <div className="adm-card-head">
                  <h2>Latest orders</h2>
                  {orders.length > 0 && (
                    <Link to="/admin/orders" className="adm-link">
                      See all orders
                    </Link>
                  )}
                </div>
                {!ordersLoaded ? (
                  <p className="adm-empty">Loading orders...</p>
                ) : latestOrders.length === 0 ? (
                  <p className="adm-empty">
                    No orders yet. New orders show up here as soon as a customer checks out.
                  </p>
                ) : (
                  <ul className="adm-rows">
                    {latestOrders.map((order) => (
                      <li className="adm-row" key={order._id}>
                        <div>
                          <strong>Order {orderNo(order._id)}</strong>
                          <small>
                            {order.customer ? order.customer.username : "Deleted user"},{" "}
                            {orderDate(order.createdOn)}
                          </small>
                        </div>
                        <span className={`status-chip ${order.orderStatus}`}>
                          {statusLabel[order.orderStatus]}
                        </span>
                        <span className="adm-row-total">₹ {order.orderCost}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="adm-card">
                <div className="adm-card-head">
                  <h2>Newest items</h2>
                  {items.length > 0 && (
                    <Link to="/adminshop" className="adm-link">
                      See all items
                    </Link>
                  )}
                </div>
                {newestItems.length === 0 ? (
                  <p className="adm-empty">
                    Nothing in the shop yet. Add your first item and it shows up here.
                  </p>
                ) : (
                  <div className="adm-mini-grid">
                    {newestItems.map((element) => (
                      <Link
                        to={`/item/description/${element._id}`}
                        className="adm-mini"
                        key={element._id}
                      >
                        <span className="adm-mini-pic">
                          <img
                            src={itemPic(element) || logo}
                            alt={element.itemTitle}
                            loading="lazy"
                          />
                        </span>
                        <b>{element.itemTitle}</b>
                        <span>₹ {finalPrice(element)}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
export default UserProfile;
