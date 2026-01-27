import React, { useContext, useState } from "react";
import "./CreateItem.scss";
import { ContextJ } from "../../context/Store";
import { useNavigate } from "react-router-dom";
import { AiOutlineRollback } from "react-icons/ai";
import UploadItemPic from "./UploadItemPic";
/***jaybee***/
import { categories } from "../../utils/price";
import { checkItem, focusFirstError } from "../../utils/itemForm";
import ItemPreview from "../admin/ItemPreview";

const CreateItem = ({ setShowForm }) => {
  /***jaybee***/
  const { createItems, loading } = useContext(ContextJ);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    itemTitle: "",
    itemCost: "",
    discount: "",
    description: "",
    category: "",
  });
  /***jaybee***/
  const [errors, setErrors] = useState({});

  const [showUploadForm, setShowUploadForm] = useState(false);

  const [showUpload, setShowUpload] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevInput) => ({ ...prevInput, [name]: value }));
  };

  /***jaybee***/
  // check the fields first, then save and go to picture upload only if the item was really created
  const handleSave = async (e) => {
    e.preventDefault();
    const found = checkItem(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found, "new");
      return;
    }
    const created = await createItems(formData);
    // setShowUpload(true);
    if (created) setShowUploadForm(true);
  };

  // label, error and aria for one field
  const field = (name) => ({
    id: `new-${name}`,
    name,
    onChange: handleChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `new-${name}-error` : undefined,
  });
  const errorOf = (name) =>
    errors[name] && (
      <p className="adm-error" id={`new-${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <>
      {showUploadForm ? (
        <UploadItemPic
          setShowForm={setShowForm}
          setShowUploadForm={setShowUploadForm}
        />
      ) : (
        /***jaybee***/
        <div className="adm-form-layout">
          <div className="adm-card adm-form-card">
            <p className="adm-step">Step 1 of 2</p>
            <h2>Item details</h2>

            {showUpload ? (
              <button>Upload Pictures</button>
            ) : (
              <form className="adm-form" noValidate onSubmit={handleSave}>
                <div className="adm-field adm-field--full">
                  <label htmlFor="new-itemTitle">Item name</label>
                  <input type="text" {...field("itemTitle")} />
                  {errorOf("itemTitle")}
                </div>
                <div className="adm-field adm-field--full">
                  <label htmlFor="new-description">Description</label>
                  <textarea
                    className="description"
                    placeholder="Size, colours and what is written on it"
                    {...field("description")}
                  />
                  {errorOf("description")}
                </div>

                <div className="adm-field">
                  <label htmlFor="new-itemCost">Price (₹)</label>
                  <input type="number" inputMode="numeric" min="1" {...field("itemCost")} />
                  {errorOf("itemCost")}
                </div>
                <div className="adm-field">
                  <label htmlFor="new-discount">Discount (%)</label>
                  <input type="number" inputMode="numeric" min="0" max="100" {...field("discount")} />
                  {errors.discount ? (
                    errorOf("discount")
                  ) : (
                    <p className="adm-hint">Leave it empty for no discount</p>
                  )}
                </div>
                {/***jaybee***/}
                {/* select so it always matches the shop filter */}
                <div className="adm-field adm-field--full">
                  <label htmlFor="new-category">Category</label>
                  <select value={formData.category} {...field("category")}>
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
                    {loading ? "Saving..." : "Save and add picture"}
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--line"
                    onClick={() => {
                      setShowForm(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {showUpload ? (
              <div>
                <button
                  onClick={() => {
                    // createItems(formData);
                    navigate("/usershop");
                  }}
                >
                  Submit
                </button>
                <button
                  onClick={() => {
                    setShowUpload(false);
                  }}
                >
                  {" "}
                  <AiOutlineRollback /> Back
                </button>
              </div>
            ) : (
              ""
            )}
          </div>

          <ItemPreview data={formData} />
        </div>
      )}
    </>
  );
};

export default CreateItem;
