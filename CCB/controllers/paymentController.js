/***jaybee***/
const { messageHandler } = require("../utils/messageHandler");

const createPaymentIntent = async (req, res) => {
  try {
    /***jaybee***/
    // online payment not added yet, only cash on delivery for now
    return messageHandler(res, 501, "Online payment is not available yet, please use Cash on Delivery");
} catch (error) {
    console.log(error);
    /***jaybee***/
    return messageHandler(res, 500, "Server error");
  }
};


module.exports = {createPaymentIntent}
