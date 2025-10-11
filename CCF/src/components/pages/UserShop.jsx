import React, { useContext, useState } from "react";
import { ContextJ } from "../../context/Store";
import EditForm from "../atoms/EditForm";
/***jaybee***/
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "./UserShop.css";
/***jaybee***/
import { categories, finalPrice, itemPic } from "../../utils/price";
import logo from "../../assets/logo.png";

const UserShop = () => {
  /***jaybee***/
  const { item, itemsLoaded, addToCart, user } = useContext(ContextJ);
  const [editForm, setEditForm] = useState(false);

  /***jaybee***/
  // footer links open the shop with ?category=...
  const [searchParams] = useSearchParams();
  const [categoryFilter, setCategoryFilter] = useState(
    searchParams.get("category") || "All"
  );

  const [sortOption, setSortOption] = useState("None");

  const navigate = useNavigate();
  /***jaybee***/
  const isAdmin = user && user.role === "admin";

  const filteredItems =
    Array.isArray(item) && item.length > 0
      ? categoryFilter === "All"
        ? item
        : item.filter((element) => element.category === categoryFilter)
      : [];

  const sortedItems = [...filteredItems].sort((a, b) => {
    /***jaybee***/
    // sort by the price people actually pay (after discount)
    if (sortOption === "LowToHigh") {
      return finalPrice(a) - finalPrice(b);
    } else if (sortOption === "HighToLow") {
      return finalPrice(b) - finalPrice(a);
    } else {
      return 0; 
    }
  });

  return (
    <>
      {/* Hero Section */}
      <div className="heroShop">
        <p>Shop Your Favorite Calligraphy Items here</p>

        {/* Filter and Sorting Controls */}
        {/***jaybee***/}
        {/* category as chips (one tap) instead of a dropdown, sort as a pill select */}
        <div className="filter-container shop-filters">
          {/* Category Filter */}
          <div className="filter-chips" role="group" aria-label="Filter by category">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                className={categoryFilter === c ? "chip active" : "chip"}
                aria-pressed={categoryFilter === c}
                onClick={() => setCategoryFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Sorting Options */}
          <div className="filter-sort">
            <label htmlFor="sort-option">Sort by</label>
            <select
              id="sort-option"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="None">Newest</option>
              <option value="LowToHigh">Price: Low to High</option>
              <option value="HighToLow">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/***jaybee***/}
      {itemsLoaded && sortedItems.length > 0 && (
        <p className="shop-count">
          {sortedItems.length} {sortedItems.length === 1 ? "piece" : "pieces"}
          {categoryFilter !== "All" && ` in ${categoryFilter}`}
        </p>
      )}

      {/* Conditionally render the edit form or the list of items */}
      {editForm ? (
        <EditForm setEditForm={setEditForm} />
      ) : (
        <div className="useritems">
          {sortedItems.length > 0 ? (
            sortedItems.map((element, index) => (
              <div className="useritem" key={element.id || index}>
                <div className="useritem-image-wrapper">
                  {/* Link to item description page */}
                  <Link to={`/item/description/${element._id}`}>
                    <img
                      /***jaybee***/
                      src={itemPic(element) || logo}
                      alt={element.itemTitle}
                      className="useritem-image"
                      loading="lazy"
                    />
                  </Link>
                  {/***jaybee***/}
                  {element.discount > 0 && (
                    <span className="useritem-badge">{element.discount}% OFF</span>
                  )}
                </div>
                <div className="useritem-header">
                  {/***jaybee***/}
                  <Link to={`/item/description/${element._id}`} className="useritem-title-link">
                    <h3 className="useritem-title">{element.itemTitle}</h3>
                  </Link>
                  <div className="useritem-actions">
                    {/* Edit and Delete icons can be added here if needed */}
                  </div>
                </div>
                <div className="useritem-details">
                  {/***jaybee***/}
                  <p className="useritem-cost">
                    ₹ {finalPrice(element)}
                    {element.discount > 0 && (
                      <span className="useritem-old-cost">₹ {element.itemCost}</span>
                    )}
                  </p>
                  {/* Additional details like description, discount, category can be added here */}
                </div>
                {/***jaybee***/}
                {!isAdmin && (
                  <div className="useritem-buttons">
                    <button
                      onClick={() => addToCart(element._id)}
                      className="useradd-cart-btn"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => navigate(`/order/payment/${element._id}`)}
                      className="userbuy-now-btn"
                    >
                      Buy Now
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            /***jaybee***/
            <p className="useritems-empty">
              {!itemsLoaded
                ? "Loading items..."
                : categoryFilter === "All"
                ? "No items available yet, check back soon!"
                : "No items in this category yet."}
            </p>
          )}
        </div>
      )}
    </>
  );
};

export default UserShop;
