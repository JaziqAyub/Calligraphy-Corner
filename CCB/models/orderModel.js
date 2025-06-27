const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: "Item"},
  /***jaybee***/
  // all the items of the order (buy now = 1 item, cart checkout = many), price saved at the time of order
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: "Item" },
      itemTitle: { type: String },
      picUrl: { type: String },
      price: { type: Number },
      quantity: { type: Number, default: 1 },
    },
  ],
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  orderCost: { type: Number, require: true },
  paymentMode: { type: String, enum: ["cod", "card", "online"] },
  payment : {type: mongoose.Schema.Types.ObjectId, ref: "Payment" },
  orderStatus: { type: String, enum: ["completed", "pending" , "cancelled" , "refunded" , "inTransit"] , default : "pending" },

  shippingAddress: { type: String, required: true }, 
  landmark: { type: String, required: true }, 
  city: { type: String, required: true}, 
  postalCode: { type: Number, required: true},
  /***jaybee***/
  phone: { type: String },

  /***jaybee***/
  createdOn: { type: Date, default: Date.now },
  updatedOn: { type: Date, default: Date.now },
});


const Order = mongoose.model("Order", orderSchema);

module.exports = { Order };