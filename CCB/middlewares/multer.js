const multer = require("multer");

const upload = multer({
  dest: "CCuploads",
  limits : {
    fieldSize : 1024*1024*10,
    /***jaybee***/
    fileSize : 1024*1024*5, //5mb per picture
  },
  /***jaybee***/
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});
const multmid = upload.single("image");


module.exports = { multmid };
