import React, { useContext, useEffect, useRef, useState } from "react";
import { ContextJ } from "../../context/Store";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./UploadItemPic.scss";
/***jaybee***/
import { IsAuthorised } from "../../utils/IsAuthorised";
import { itemPic } from "../../utils/price";
import AdminTop from "../admin/AdminTop";
import ItemPreview from "../admin/ItemPreview";

/***jaybee***/
// setShowForm is there when this opens inside "add an item" (step 2),
// without it this is the /admin/upload page (change picture of an item)
const UploadItemPic = ({ setShowForm }) => {
  /***jaybee***/
  const { UploadItemPicture, getItemById, loading } = useContext(ContextJ);
  const canSee = IsAuthorised(true);
  const itemId = sessionStorage.getItem("itemId");
  const [image, setImage] = useState(null);
  const [loadImage, setLoadImage] = useState(false);
  /***jaybee***/
  const [picFile, setPicFile] = useState(null); // the real file, base64 is only for preview
  const [current, setCurrent] = useState(null); // the item we are adding the picture to
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef(null);
  const embedded = Boolean(setShowForm);

  /***jaybee***/
  useEffect(() => {
    if (!canSee || !itemId) return;
    getItemById(itemId).then((data) => {
      if (data) setCurrent(data);
    });
  }, [canSee, itemId, getItemById]);

  //   converting into base64
  /***jaybee***/
  // same for a picked file and a dropped file
  const pickFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a picture (JPG, PNG or WebP)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Picture should be less than 5MB");
      return;
    }
    setPicFile(file);
    const reader = new FileReader();
    reader.readAsDataURL(file); // Convert file to base64 string
    reader.onload = () => {
      if (reader.readyState === 2) {
        setImage(reader.result); // Store base64 string in state
        setLoadImage(true);
      }
    };
  };
  const handleImage = (e) => {
    const file = e.target.files[0]; // Get the file from the input
    pickFile(file);
  };

  const formData = new FormData();
  /***jaybee***/
  // backend (multer) needs the file itself, not the base64 string
  formData.append("image", picFile);
  const navigate = useNavigate();

  if (!canSee) return null;

  /***jaybee***/
  const oldPic = current && itemPic(current);
  const card = (
    <div className="adm-card adm-form-card adm-upload">
      {embedded && <p className="adm-step">Step 2 of 2</p>}
      <h2>{embedded ? "Add a picture" : "Item picture"}</h2>
      <p className="adm-hint">
        {current ? `For ${current.itemTitle}. ` : ""}A square photo looks best in the shop. JPG,
        PNG or WebP, up to 5 MB.
      </p>

      <button
        type="button"
        className={dragOver ? "adm-drop is-over" : "adm-drop"}
        onClick={() => fileInput.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          pickFile(e.dataTransfer.files[0]);
        }}
        aria-label={image ? "Choose another picture" : "Choose a picture"}
      >
        {image ? (
          <img src={image} alt="Preview of uploaded item" />
        ) : oldPic ? (
          <img src={oldPic} alt={current.itemTitle} />
        ) : (
          <span>Drop a picture here or click to choose one</span>
        )}
      </button>
      <input
        id="file-upload"
        type="file"
        /***jaybee***/
        accept="image/*"
        ref={fileInput}
        onChange={handleImage}
        className="file-input"
      />
      {/*{{above image is not readable, weve to convert it first to base64 url to make it readable, image of usestate}} */}

      <div className="adm-form-actions">
        <button
          className="adm-btn adm-btn--dark"
          disabled={!loadImage || loading}
          onClick={async () => {
            if (itemId !== null) {
              const upload = await UploadItemPicture(formData, itemId);
              if (upload) {
                /***jaybee***/
                // back to the admin item list, it shows the new picture
                navigate("/adminshop");
                toast.success(embedded ? "Item added to the shop!" : "Picture updated!");
              }
            }
          }}
        >
          {loading ? "Uploading..." : "Upload picture"}
        </button>
        <button
          type="button"
          className="adm-btn adm-btn--line"
          onClick={() => fileInput.current.click()}
        >
          {image ? "Choose another picture" : "Choose a picture"}
        </button>
        {embedded && (
          <button
            type="button"
            className="adm-btn adm-btn--line"
            onClick={() => navigate("/adminshop")}
          >
            Skip the picture
          </button>
        )}
      </div>
    </div>
  );

  // the new picture shows in the shop preview before it is uploaded
  const withPreview = (
    <div className="adm-form-layout">
      {card}
      {current && <ItemPreview data={current} pic={image || oldPic} />}
    </div>
  );

  // inside "add an item" the page around it already has the green band
  if (embedded) return withPreview;
  return (
    <div className="adm">
      <AdminTop title="Change picture" fact={current ? current.itemTitle : null} />
      <div className="adm-wrap adm-section">{withPreview}</div>
    </div>
  );
};

export default UploadItemPic;
