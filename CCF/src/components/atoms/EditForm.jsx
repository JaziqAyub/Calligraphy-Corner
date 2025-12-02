import React, { useContext, useEffect, useState } from "react";
import "./EditForm.scss";
import { ContextJ } from "../../context/Store";
import { ImForward } from "react-icons/im";
/***jaybee***/
// import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
/***jaybee***/
import { categories } from "../../utils/price";

const EditForm = ({ setEditForm }) => {
  /***jaybee***/
  const { editItemById, getItemById } = useContext(ContextJ);
  // useState(item) only ran once (with the whole item list), so form was empty - fill it after fetch
  const [formData, setFormData] = useState({
    itemTitle: "",
    description: "",
    itemCost: "",
    discount: "",
    category: "",
  });
  const itemId = sessionStorage.getItem("itemId")

  const navigate = useNavigate();
  useEffect(() => {
    /***jaybee***/
    getItemById(itemId).then((data) => {
      if (data) {
        setFormData({
          itemTitle: data.itemTitle || "",
          description: data.description || "",
          itemCost: data.itemCost || "",
          discount: data.discount || 0,
          category: data.category || "",
        });
      }
    });
  }, [getItemById, itemId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevInput) => ({ ...prevInput, [name]: value }));
  };

  return (
    <>
      <div className="edititem">
        <h3>Edit your item</h3>
        <form>
          <input
            type="text"
            placeholder="Item Title"
            name="itemTitle"
            value={formData.itemTitle}
            onChange={handleChange}
          />
          <textarea
            className="description"
            placeholder="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <input
            type="number"
            placeholder="Item Cost"
            name="itemCost"
            value={formData.itemCost}
            onChange={handleChange}
          />
          <input
            type="number"
            placeholder="Item Discount"
            name="discount"
            value={formData.discount}
            onChange={handleChange}
          />
          {/***jaybee***/}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </form>
        <button
          onClick={async () => {
            const item = await editItemById(itemId, formData);

            if (item) {
              setEditForm(false);
              /***jaybee***/
              // toast.success("Item Updated Succesfully!"); // Store (editItemById) already shows the message, was coming twice
            }
          }}
        >
          Save
        </button>

        <button
          className="create"
          onClick={async () => {
            const item = await editItemById(itemId, formData);

            if (item) {
              setFormData({
                itemTitle: "",
                description: "",
                itemCost: "",
                discount: "",
                category: "",
              });

              navigate("/admin/upload");
            }
          }}
        >
          Edit and continue{" "}
          <ImForward style={{ fontSize: "12px", marginLeft: "10px" }} />
        </button>
      </div>
    </>
  );
};

export default EditForm;
