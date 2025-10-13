/***jaybee***/
import React, { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ContextJ } from "../../context/Store";
import "./description.css";
/***jaybee***/
import { finalPrice, itemPic } from "../../utils/price";
import logo from "../../assets/logo.png";

const Description = () => {
  /***jaybee***/
  const { item, itemsLoaded, addToCart, user } = useContext(ContextJ);
  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  // Find the selected item based on the ID
  /***jaybee***/
  const selectedItem = Array.isArray(item)
    ? item.find((element) => element._id === id)
    : null;

  /***jaybee***/
  // items load after the page opens (refresh / shared link), dont show "not found" too early
  if (!selectedItem && !itemsLoaded) {
    return <p className="item-detail-msg">Loading...</p>;
  }

  if (!selectedItem) {
    /***jaybee***/
    return (
      <div className="item-detail-msg">
        <p>Item not found!</p>
        <Link to="/usershop">Back to shop</Link>
      </div>
    );
  }

  /***jaybee***/
  const isAdmin = user && user.role === "admin";
  const price = finalPrice(selectedItem);

  return (
    <div className="item-detail-container">
      <img
        /***jaybee***/
        src={itemPic(selectedItem) || logo}
        alt={selectedItem.itemTitle}
        className="item-detail-image"
      />
      <div className="item-detail-info">
        <h1>{selectedItem.itemTitle}</h1>
        {/***jaybee***/}
        <p>
          Price: ₹ {price}
          {selectedItem.discount > 0 && (
            <span className="item-detail-old">₹ {selectedItem.itemCost}</span>
          )}
        </p>
        {/***jaybee***/}
        <p style={{ color: "green" }}>
          {selectedItem.discount > 0
            ? `${selectedItem.discount}% off - you save ₹ ${selectedItem.itemCost - price}`
            : "Handmade to order"}
        </p>
        <p>Description: <span>{selectedItem.description}</span></p>
        <p>Category: #{selectedItem.category}</p>
        {/***jaybee***/}
        {!isAdmin && (
          <div className="item-detail-actions">
            <div className="qty-picker">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less">
                -
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="More">
                +
              </button>
            </div>
            <button
              className="userdescadd-cart-btn"
              onClick={() => addToCart(selectedItem._id, qty)}
            >
              Add to Cart
            </button>
            <button
              onClick={() =>
                navigate(`/order/payment/${selectedItem._id}?qty=${qty}`)
              }
              className="userdescbuy-now-btn"
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Description;
