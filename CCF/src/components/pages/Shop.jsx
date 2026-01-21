import React, { useContext, useState } from "react";
import { ContextJ } from "../../context/Store";
import "./Shop.css";
import EditForm from "../atoms/EditForm";
import { MdDelete, MdEdit } from "react-icons/md";
/***jaybee***/
import { Link, useNavigate } from "react-router-dom";
// import Order from "./Order";
/***jaybee***/
import { IsAuthorised } from "../../utils/IsAuthorised";
import { categories, finalPrice, itemPic } from "../../utils/price";
import AdminTop from "../admin/AdminTop";
import logo from "../../assets/logo.png";

const Shop = () => {
  const { user, deleteItemById } = useContext(ContextJ);
  const [editForm, setEditForm] = useState(false);
  /***jaybee***/
  const canSee = IsAuthorised(true);
  const [category, setCategory] = useState("All");
  // const [showOrder, setShowOrder] = useState(false);

  // const formData = {
  //   paymentMode: "card",
  //   shippingAddress: "Bemina",
  //   landmark: "Hospital",
  //   city: "Sgr",
  //   postalCode: "190018",
  // };
  const navigate = useNavigate()
  /***jaybee***/
  if (!canSee) return null;

  const items = user.items || [];
  const shown = category === "All" ? items : items.filter((i) => i.category === category);
  const countOf = (c) => (c === "All" ? items.length : items.filter((i) => i.category === c).length);
  const usedCategories = new Set(items.map((i) => i.category)).size;

  return (
    <div className="adm">
      {/***jaybee***/}
      {/* green band like the homepage hero, was a plain "ADMIN DASHBOARD" heading */}
      <AdminTop
        title={editForm ? "Edit item" : "Items"}
        fact={
          editForm
            ? "Changes show in the shop as soon as you save"
            : `${items.length} ${items.length === 1 ? "item" : "items"} in ${usedCategories} ${
                usedCategories === 1 ? "category" : "categories"
              }`
        }
        action={
          editForm
            ? null
            : { label: "Add an item", onClick: () => navigate("/admin/profile?add=1") }
        }
      />

      <div className="adm-wrap adm-section">
        {editForm ? (
          <EditForm setEditForm={setEditForm} />
        ) : items.length === 0 ? (
          /***jaybee***/
          <div className="adm-card">
            <h2>No items yet</h2>
            <p className="adm-empty" style={{ marginTop: "0.6rem" }}>
              Add your first item with a picture, price and category.{" "}
              <Link to="/admin/profile?add=1" className="adm-link">
                Add an item
              </Link>
            </p>
          </div>
        ) : (
          <>
            {/***jaybee***/}
            <div className="adm-toolbar">
              <div className="adm-chips" role="group" aria-label="Filter by category">
                {["All", ...categories].map((c) => (
                  <button
                    key={c}
                    className={category === c ? "adm-chip active" : "adm-chip"}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c} <em>{countOf(c)}</em>
                  </button>
                ))}
              </div>
            </div>

            {shown.length === 0 && (
              <p className="adm-empty">No items in this category yet.</p>
            )}
            <div className="adm-products">
              {shown.map((element, index) => (
                <article className="adm-product" key={element._id || index}>
                  {/* picture opens the item the way customers see it */}
                  <Link
                    to={`/item/description/${element._id}`}
                    className="adm-product-pic"
                  >
                    <img
                      /***jaybee***/
                      src={itemPic(element) || logo}
                      alt={element.itemTitle}
                      loading="lazy"
                    />
                    {element.discount > 0 && (
                      <span className="adm-badge">{element.discount}% OFF</span>
                    )}
                  </Link>
                  <div className="adm-product-body">
                    <span className="adm-product-cat">{element.category}</span>
                    <h3>{element.itemTitle}</h3>
                    <p className="adm-product-desc">{element.description}</p>
                    <p className="adm-price">
                      ₹ {finalPrice(element)}
                      {element.discount > 0 && <s>₹ {element.itemCost}</s>}
                    </p>
                  </div>
                  <div className="adm-product-actions">
                    <button
                      className="adm-btn adm-btn--line"
                      aria-label={`Edit ${element.itemTitle}`}
                      onClick={() => {
                        sessionStorage.setItem("itemId", element._id);
                        setEditForm(true);
                        window.scrollTo(0, 0);
                      }}
                    >
                      <MdEdit aria-hidden="true" /> Edit
                    </button>
                    <button
                      className="adm-btn adm-btn--danger"
                      aria-label={`Delete ${element.itemTitle}`}
                      onClick={() => {
                        /***jaybee***/
                        // alert() deleted it anyway, confirm() lets admin say no
                        if (window.confirm(`Delete "${element.itemTitle}" from the shop?`)) {
                          deleteItemById(element._id);
                        }
                      }}
                    >
                      <MdDelete aria-hidden="true" /> Delete
                    </button>
                  </div>
                  {/* <button
                    // onClick={async () => {
                    //   createOrder(element._id, formData);
                    // }}
                    // onClick={navigate("/order/payment")}
                    className="buy-now-btn"
                  >
                    Buy Now
                  </button> */}
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
export default Shop;
