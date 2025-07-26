/***jaybee***/
const { User } = require("../models/userModel");
const { messageHandler } = require("../utils/messageHandler");

//MIDDLEWARE - use after isAuthenticated, it needs req.userId
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return messageHandler(res, 404, "User not found");
    }
    if (user.role !== "admin") {
      return messageHandler(res, 403, "Only admin can do this");
    }
    return next();
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500, "Server error");
  }
};

module.exports = { isAdmin };
