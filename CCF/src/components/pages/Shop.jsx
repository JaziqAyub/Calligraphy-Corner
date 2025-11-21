import React, { useContext, useState } from "react";
import { ContextJ } from "../../context/Store";
import "./Shop.css";
import EditForm from "../atoms/EditForm";
import { MdDelete, MdEdit } from "react-icons/md";
// import { useNavigate } from "react-router-dom";
// import Order from "./Order";
/***jaybee***/
import { IsAuthorised } from "../../utils/IsAuthorised";
import { itemPic } from "../../utils/price";
import { Link } from "react-router-dom";

const Shop = () => {
  const { user, deleteItemById } = useContext(ContextJ);
  const [editForm, setEditForm] = useState(false);
  /***jaybee***/
  const canSee = IsAuthorised(true);
  // const [showOrder, setShowOrder] = useState(false);

  // const formData = {
  //   paymentMode: "card",
  //   shippingAddress: "Bemina",
  //   landmark: "Hospital",
  //   city: "Sgr",
  //   postalCode: "190018",
  // };
  // const navigate = useNavigate()
  /***jaybee***/
  if (!canSee) return null;
  return (
    <>
      <h1
        style={{
          textAlign: "center",
          color: "white",
          backgroundColor: "darkolivegreen",
          fontFamily: "sans-serif",
        }}
      >
        ADMIN DASHBOARD
      </h1>

      {editForm ? (
        <EditForm setEditForm={setEditForm} />
      ) : (
        <div className="items">
          {/***jaybee***/}
          {user.items && user.items.length === 0 && (
            <p className="admin-empty">
              No items yet. <Link to="/admin/profile">Add your first item</Link>
            </p>
          )}
          {user.items &&
            user.items.map((element, index) => (
              <div className="item" key={element.id || index}>
                <div className="item-header">
                  <h3 className="item-title">{element.itemTitle}</h3>
                  <div className="item-actions">
                    <MdEdit
                      style={{ color: "green", cursor: "pointer" }}
                      onClick={() => {
                        sessionStorage.setItem("itemId", element._id);
                        setEditForm(true);
                      }}
                    />
                    <MdDelete
                      style={{ color: "maroon", cursor: "pointer" }}
                      onClick={() => {
                        /***jaybee***/
                        // alert() deleted it anyway, confirm() lets admin say no
                        if (window.confirm("Do you want to delete this item?")) {
                          deleteItemById(element._id);
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="item-image-wrapper">
                  <img
                    /***jaybee***/
                    src={itemPic(element)}
                    alt={element.itemTitle}
                    className="item-image"
                  />
                </div>
                <div className="item-details">
                  <p className="item-cost">Rs {element.itemCost}</p>

                  <p className="item-description">{element.description}</p>
                  <p className="item-discount">
                    Discount: {element.discount} %
                  </p>
                  <p className="item-category">#{element.category}</p>
                </div>
                {/* <button>
                  Add to Cart
                </button> */}
                {/* <button
                  // onClick={async () => {
                  //   createOrder(element._id, formData);
                  // }}
                  // onClick={navigate("/order/payment")}
                  className="buy-now-btn"
                >
                  Buy Now
                </button> */}
              </div>
            ))}
        </div>
      )}
    </>
  );
};
export default Shop;
