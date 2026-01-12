const express = require("express");
const {
  registerHandler,
  loginHandler,
  forgotPassHandler,
  resetPassHandler,
  deleteUserHandler,
  getUser,
  changePasshandler,
  uploadProfilePic,
  uploadPic,
  uploadItemPic,
  /***jaybee***/
  logoutHandler,
} = require("./controllers/userController");
const connectDb = require("./config/connectDb");
const cors = require("cors");
const { isAuthorised } = require("./auth/isAuthorised");
const { isAuthenticated } = require("./auth/isAuthenticated");
const cookieParser = require("cookie-parser");
const {
  createItem,
  getAllItems,
  getItemById,
  editItemById,
  deleteServiceById,
  deleteItemById,
} = require("./controllers/itemController");
const {
  createOrder,
  cancelOrder,
  getAllOrders,
  getAllOrderById,
  getOrderById,
  /***jaybee***/
  checkoutCart,
  getMyOrders,
  updateOrderStatus,
} = require("./controllers/orderController");
const { createPaymentIntent } = require("./controllers/paymentController");
const { multmid } = require("./middlewares/multer");
/***jaybee***/
const {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
} = require("./controllers/cartController");
const { isAdmin } = require("./auth/isAdmin");
const { sendContactMessage } = require("./controllers/contactController");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config();

const app = express();

/***jaybee***/
// app runs behind a proxy in production (vercel /api + hosting), needed for correct ip in rate limit
app.set("trust proxy", 1);
// security headers, cross-origin so the frontend can show pictures from /uploads
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

// Middleware to parse JSON bodies
app.use(express.json());

// CORS configuration: allow requests from your Vercel frontend
/***jaybee***/
// extra frontend urls can be added in .env -> CLIENT_URL=https://a.com,https://b.com
const allowedOrigin = [
  "https://calligraphy-corner.vercel.app",
  "http://localhost:3000",
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : []),
];
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

app.use(cookieParser());

/***jaybee***/
// pictures saved locally when cloudinary is not set in .env (local dev)
app.use("/uploads", express.static(path.join(__dirname, "CCuploads")));

// limits so nobody can spam login / reset / contact
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  keyGenerator: (req) => `${req.ip}-${(req.body && req.body.email) || ""}`,
  message: { message: "Too many tries, please wait 15 minutes and try again." },
});
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  // through the vercel /api proxy every visitor comes with vercel's ip, so count per email too
  keyGenerator: (req) => `${req.ip}-${(req.body && req.body.email) || ""}`,
  message: { message: "Too many messages, please try again after an hour." },
});

// Connect to the Database
connectDb();

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Hello!" });
});

// User Routes
app.post("/user/register", registerHandler);
/***jaybee***/
app.post("/user/login", authLimiter, loginHandler);
app.post("/user/logout", logoutHandler);
app.post("/user/forgotPass", authLimiter, forgotPassHandler);
app.put("/user/password/reset/:userId", authLimiter, resetPassHandler);
app.get("/user/isAuth/:token", isAuthorised);
app.post("/user/delete", isAuthenticated, deleteUserHandler);
app.get("/getUser", isAuthenticated, getUser);
app.post("/user/changePassword", isAuthenticated, changePasshandler);

// Item Routes
/***jaybee***/
// anyone can see the items, only admin can add / edit / delete
app.post("/admin/createItem", isAuthenticated, isAdmin, createItem);
app.get("/items/all", getAllItems);
app.get("/items/item", getItemById);
app.put("/item/edit", isAuthenticated, isAdmin, editItemById);
app.delete("/item/delete/:itemId", isAuthenticated, isAdmin, deleteItemById);
// auth first, so files are not saved for people who are not admin
app.post("/admin/upload/Itempicture", isAuthenticated, isAdmin, multmid, uploadItemPic);

// Order Routes
app.post("/customer/create/order", isAuthenticated, createOrder);
app.get("/customer/fetch/order", isAuthenticated, getOrderById);
app.put("/customer/cancel/order", isAuthenticated, cancelOrder);
/***jaybee***/
app.get("/customer/fetchAll/orders", isAuthenticated, isAdmin, getAllOrders);
app.get("/customer/my/orders", isAuthenticated, getMyOrders);
app.post("/customer/checkout", isAuthenticated, checkoutCart);
app.put("/admin/order/status", isAuthenticated, isAdmin, updateOrderStatus);

// Payment Route
app.post("/customer/pay/order", isAuthenticated, createPaymentIntent);

// Cart Route
app.post("/add-to-cart", isAuthenticated, addToCart);
/***jaybee***/
app.get("/cart", isAuthenticated, getCart);
app.put("/cart/update", isAuthenticated, updateCartItem);
app.delete("/cart/remove/:itemId", isAuthenticated, removeFromCart);

/***jaybee***/
// Contact Route
app.post("/contact", contactLimiter, sendContactMessage);

// unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// errors passed with next(err), mostly multer (big file / not an image)
app.use((err, req, res, next) => {
  console.log(err);
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "Picture should be less than 5MB" });
  }
  return res.status(400).json({ message: err.message || "Something went wrong" });
});

// Listen on PORT from environment variable or default to 4011
const PORT = process.env.PORT || 4011;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
