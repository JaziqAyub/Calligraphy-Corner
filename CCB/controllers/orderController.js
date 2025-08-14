const { Item } = require("../models/itemModel");
const { Order } = require("../models/orderModel");
const { User } = require("../models/userModel");
const { messageHandler } = require("../utils/messageHandler");
/***jaybee***/
const { Cart } = require("../models/cartModel");
const { sendMail, mailUser } = require("../utils/nodemailer");

/***jaybee***/
// address check, used by buy now and cart checkout both
const checkAddress = ({ paymentMode, shippingAddress, landmark, city, postalCode, phone }) => {
  if (!shippingAddress || !landmark || !city || !postalCode || !phone) {
    return "Please fill all the address details";
  }
  if (!/^\d{6}$/.test(String(postalCode).trim())) {
    return "Postal code should be 6 digits";
  }
  if (!/^[6-9]\d{9}$/.test(String(phone).replace(/\D/g, "").slice(-10))) {
    return "Please enter a valid 10 digit phone number";
  }
  if (paymentMode && paymentMode !== "cod") {
    return "Only Cash on Delivery is available right now";
  }
  return null;
};

// price of one piece after discount (whole rupees)
const priceAfterDiscount = (item) =>
  Math.round(item.itemCost - item.itemCost * ((item.discount || 0) / 100));

// mail to shop owner (new order) + customer (confirmation), order is placed even if mail fails
const sendOrderMails = async (order, user) => {
  try {
    const list = order.items
      .map((i) => `${i.itemTitle} x ${i.quantity} = Rs ${i.price * i.quantity}`)
      .join("\n");
    const address = `${order.shippingAddress}, ${order.landmark}, ${order.city} - ${order.postalCode}\nPhone: ${order.phone}`;
    await sendMail({
      to: mailUser,
      subject: `New order #${order._id.toString().slice(-6).toUpperCase()} - Rs ${order.orderCost} (COD)`,
      text: `New order from ${user.username} (${user.email})\n\n${list}\n\nTotal: Rs ${order.orderCost} - Cash on Delivery\n\nShip to:\n${address}`,
    });
    await sendMail({
      to: user.email,
      subject: "Calligraphy Corner - Order placed",
      text: `Hi ${user.username},\n\nThanks for your order! We'll start working on it soon.\n\n${list}\n\nTotal: Rs ${order.orderCost} (pay on delivery)\n\nShipping to:\n${address}\n\nCalligraphy Corner`,
    });
  } catch (error) {
    console.log("order mail failed", error);
  }
};

const createOrder = async (req, res) => {
  try {
    const { itemId } = req.query;
    const item = await Item.findById(itemId);
    const userId = req.userId;
    const user = await User.findById(userId);
    const { paymentMode, shippingAddress, landmark, city, postalCode } =
      req.body;
      // || item.isActive === false
    if (!item ) {
      return messageHandler(res, 404, "Item unavailable.");
    }
    /***jaybee***/
    if (!user || user.role === "admin") {
      return messageHandler(
        res,
        404,
        "Cant place order because you are not a customer."
      );
    }

    /***jaybee***/
    const { phone, quantity } = req.body;
    const addressError = checkAddress(req.body);
    if (addressError) {
      return messageHandler(res, 400, addressError);
    }
    const qty = Math.min(10, Math.max(1, parseInt(quantity) || 1));
    const price = priceAfterDiscount(item);
    const orderCost = price * qty;
    //    console.log(orderCost)

    const order = await Order.create({
      item: itemId,
      /***jaybee***/
      items: [
        {
          item: item._id,
          itemTitle: item.itemTitle,
          picUrl: item.picUrls && item.picUrls[0],
          price,
          quantity: qty,
        },
      ],
      orderCost: orderCost,
      /***jaybee***/
      paymentMode: paymentMode || "cod",
      customer: userId,
      shippingAddress,
      landmark,
      city,
      postalCode,
      /***jaybee***/
      phone,
    });

    const updateUsersOrderArray = user.orders.push(order._id);
    await user.save();
    await order.save();
    /***jaybee***/
    sendOrderMails(order, user);
    return messageHandler(res, 200, "Order placed successfully", order);
  } catch (error) {
    console.log(error);
    /***jaybee***/
    if (error.name === "CastError") {
      return messageHandler(res, 404, "Item unavailable.");
    }
    return res.status(500).json({ message: "Server error" });
  }
};

/***jaybee***/
// places one order with everything in the cart, then empties the cart
const checkoutCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || user.role === "admin") {
      return messageHandler(res, 404, "Cant place order because you are not a customer.");
    }
    const addressError = checkAddress(req.body);
    if (addressError) {
      return messageHandler(res, 400, addressError);
    }

    const cart = await Cart.findOne({ user: req.userId }).populate("items.item");
    const cartItems = cart ? cart.items.filter((c) => c.item) : []; // deleted items come as null
    if (cartItems.length === 0) {
      return messageHandler(res, 400, "Your cart is empty");
    }

    const items = cartItems.map((c) => ({
      item: c.item._id,
      itemTitle: c.item.itemTitle,
      picUrl: c.item.picUrls && c.item.picUrls[0],
      price: priceAfterDiscount(c.item),
      quantity: c.quantity,
    }));
    const orderCost = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const { shippingAddress, landmark, city, postalCode, phone } = req.body;

    const order = await Order.create({
      item: items[0].item,
      items,
      orderCost,
      paymentMode: "cod",
      customer: req.userId,
      shippingAddress,
      landmark,
      city,
      postalCode,
      phone,
    });

    user.orders.push(order._id);
    await user.save();
    cart.items = [];
    cart.updatedOn = Date.now();
    await cart.save();

    sendOrderMails(order, user);
    return messageHandler(res, 200, "Order placed successfully", order);
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500, "Server error");
  }
};

const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.query;
    const order = await Order.findById(orderId);
    if (!order) {
      return messageHandler(res, 404, "Order not found.");
    }
    /***jaybee***/
    // only the customer of the order or admin can see it
    if (order.customer.toString() !== req.userId) {
      const user = await User.findById(req.userId);
      if (!user || user.role !== "admin") {
        return messageHandler(res, 403, "You cannot see this order");
      }
    }
    return messageHandler(res, 200, "Order details fetched successfully", order);
  } catch (error) {
    console.log(error);
    /***jaybee***/
    return messageHandler(res, 404, "Order not found.");
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.query;
    const order = await Order.findById(orderId);
    const userId = req.userId;
    const user = await User.findById(userId);
    if (!user) {
      return messageHandler(res, 404, "User not found");
    }

    if (!order) {
      return messageHandler(res, 404, "Order not found");
    }
    const ownerOfOrder = order.customer.toString() === userId;
    if (ownerOfOrder) {
      /***jaybee***/
      if (order.orderStatus !== "pending") {
        return messageHandler(res, 400, "Only pending orders can be cancelled");
      }
      const updatedOrder = (order.orderStatus = "cancelled");
      /***jaybee***/
      order.updatedOn = Date.now();
      await order.save();
      return messageHandler(res, 200, "Order cancelled", updatedOrder);
    } else {
      return messageHandler(res, 404, "You cannot cancel the order");
    }
  } catch (error) {
    console.log(error);
    /***jaybee***/
    return messageHandler(res, 500, "Server error");
  }
};

const getAllOrders = async (req, res) => {
  try {
    /***jaybee***/
    const orders = await Order.find()
      .populate("customer", "username email")
      .sort({ createdOn: -1 });
    if (orders) {
        const message = orders.length === 1 ? " order found" : " orders found"
      return messageHandler(res, 200, orders.length  +  message, orders);
    }
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500,  "Server error");

  }
};

/***jaybee***/
// orders of the logged in customer
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.userId }).sort({ createdOn: -1 });
    return messageHandler(res, 200, "Your orders", orders);
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500, "Server error");
  }
};

// admin changes order status (pending -> inTransit -> completed etc)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.query;
    const { orderStatus } = req.body;
    const allowed = ["pending", "inTransit", "completed", "cancelled", "refunded"];
    if (!allowed.includes(orderStatus)) {
      return messageHandler(res, 400, "Invalid order status");
    }
    const order = await Order.findById(orderId);
    if (!order) {
      return messageHandler(res, 404, "Order not found");
    }
    order.orderStatus = orderStatus;
    order.updatedOn = Date.now();
    await order.save();
    return messageHandler(res, 200, "Order status updated", order);
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500, "Server error");
  }
};

/***jaybee***/
module.exports = {
  createOrder,
  cancelOrder,
  getOrderById,
  getAllOrders,
  checkoutCart,
  getMyOrders,
  updateOrderStatus,
};
