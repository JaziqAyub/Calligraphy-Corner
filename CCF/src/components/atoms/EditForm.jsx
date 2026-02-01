import React, { useContext, useEffect, useState } from "react";
import "./EditForm.scss";
import { ContextJ } from "../../context/Store";
import { ImForward } from "react-icons/im";
/***jaybee***/
// import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
/***jaybee***/
import { categories, itemPic } from "../../utils/price";
import { checkItem, focusFirstError } from "../../utils/itemForm";
import ItemPreview from "../admin/ItemPreview";

const EditForm = ({ setEditForm }) => {
  /***jaybee***/
  const { editItemById, getItemById, loading } = useContext(ContextJ);
  // useState(item) only ran once (with the whole item list), so form was empty - fill it after fetch
  const [formData, setFormData] = useState({
    itemTitle: "",
    description: "",
    itemCost: "",
    discount: "",
    category: "",
  });
  /***jaybee***/
  const [errors, setErrors] = useState({});
  const [pic, setPic] = useState(null);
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
        setPic(itemPic(data));
      }
    });
  }, [getItemById, itemId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevInput) => ({ ...prevInput, [name]: value }));
  };

  /***jaybee***/
  // check the fields, save, then either back to the list or to the picture page
  const save = async (thenPicture) => {
    const found = checkItem(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found, "edit");
      return;
    }
    const item = await editItemById(itemId, formData);

    if (item) {
      if (thenPicture) {
        setFormData({
          itemTitle: "",
          description: "",
          itemCost: "",
          discount: "",
          category: "",
        });

        navigate("/admin/upload");
      } else {
        setEditForm(false);
        // toast.success("Item Updated Succesfully!"); // Store (editItemById) already shows the message, was coming twice
      }
    }
  };

  const field = (name) => ({
    id: `edit-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `edit-${name}-error` : undefined,
  });
  const errorOf = (name) =>
    errors[name] && (
      <p className="adm-error" id={`edit-${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <>
      {/***jaybee***/}
      <div className="adm-form-layout">
        <div className="adm-card adm-form-card">
          <h2>Item details</h2>
          <form
            className="adm-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              save(false);
            }}
          >
            <div className="adm-field adm-field--full">
              <label htmlFor="edit-itemTitle">Item name</label>
              <input type="text" {...field("itemTitle")} />
              {errorOf("itemTitle")}
            </div>
            <div className="adm-field adm-field--full">
              <label htmlFor="edit-description">Description</label>
              <textarea className="description" {...field("description")} />
              {errorOf("description")}
            </div>

            <div className="adm-field">
              <label htmlFor="edit-itemCost">Price (₹)</label>
              <input type="number" inputMode="numeric" min="1" {...field("itemCost")} />
              {errorOf("itemCost")}
            </div>
            <div className="adm-field">
              <label htmlFor="edit-discount">Discount (%)</label>
              <input type="number" inputMode="numeric" min="0" max="100" {...field("discount")} />
              {errorOf("discount")}
            </div>
            {/***jaybee***/}
            <div className="adm-field adm-field--full">
              <label htmlFor="edit-category">Category</label>
              <select {...field("category")}>
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errorOf("category")}
            </div>

            <div className="adm-form-actions adm-field--full">
              <button type="submit" className="adm-btn adm-btn--dark" disabled={loading}>
                {loading ? "Saving..." : "Save changes"}
              </button>

              <button
                type="button"
                className="adm-btn adm-btn--line"
                disabled={loading}
                onClick={() => save(true)}
              >
                Save and change picture{" "}
                <ImForward style={{ fontSize: "12px", marginLeft: "4px" }} />
              </button>
              <button
                type="button"
                className="adm-btn adm-btn--line"
                onClick={() => setEditForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <ItemPreview data={formData} pic={pic} />
      </div>
    </>
  );
};

export default EditForm;
