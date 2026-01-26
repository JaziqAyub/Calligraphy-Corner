/***jaybee***/
// how the item will look in the shop, next to the add / edit form
import React from "react";
import { finalPrice } from "../../utils/price";
import logo from "../../assets/logo.png";

const ItemPreview = ({ data, pic }) => {
  const cost = Number(data.itemCost) || 0;
  const discount = Number(data.discount) || 0;
  return (
    <aside className="adm-card adm-preview">
      <h2>Shop preview</h2>
      <div className="adm-product">
        <span className="adm-product-pic">
          {pic ? (
            <img src={pic} alt={data.itemTitle || "Item picture"} />
          ) : (
            <span className="adm-preview-blank">
              <img src={logo} alt="" />
            </span>
          )}
          {discount > 0 && discount <= 100 && (
            <span className="adm-badge">{discount}% OFF</span>
          )}
        </span>
        <div className="adm-product-body">
          <span className="adm-product-cat">{data.category || "No category yet"}</span>
          <h3>{data.itemTitle || "Item name"}</h3>
          <p className="adm-price">
            ₹ {finalPrice({ itemCost: cost, discount })}
            {discount > 0 && <s>₹ {cost}</s>}
          </p>
        </div>
      </div>
    </aside>
  );
};

export default ItemPreview;
