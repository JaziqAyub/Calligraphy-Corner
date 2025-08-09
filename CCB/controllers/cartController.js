const { Cart } = require("../models/cartModel");
const { Item } = require("../models/itemModel");
const { User } = require("../models/userModel");
const { messageHandler } = require("../utils/messageHandler");

const addToCart = async (req, res) => {
  try {
    const userId = req.userId; // Get user ID from request
    const { itemId } = req.body;
    /***jaybee***/
    // quantity can come as string from frontend, "1" + 1 = "11"
    const quantity = Math.max(1, parseInt(req.body.quantity) || 1);

    if (!itemId) {
      return messageHandler(res, 400, "Item ID is required.");
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return messageHandler(res, 404, "Item not found.");
    }

    // Find the user's cart
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      // If no cart exists, create a new one
      cart = new Cart({ user: userId, items: [] });
      await cart.save();

      
    }

    // Check if the item already exists in the cart
    const existingItemIndex = cart.items.findIndex(
      (cartItem) => cartItem.item.toString() === itemId
    );

    if (existingItemIndex > -1) {
      // If item exists, update its quantity
      /***jaybee***/
      cart.items[existingItemIndex].quantity = Math.min(
        10,
        cart.items[existingItemIndex].quantity + quantity
      );
    } else {
      // If item does not exist, add it
      cart.items.push({ item: itemId, quantity: quantity || 1 });
    }
    // Add the new cart to the user's cart field
    // const user = await User.findById(userId);
    // if (user) {
    //   user.cart.push(cart._id);
    //   await user.save();
    // }

    cart.updatedOn = Date.now();
    await cart.save();

    return messageHandler(res, 200, "Item added to cart successfully.", cart);
  } catch (error) {
    console.error(error);
    return messageHandler(res, 500, "Error adding item to cart");
  }
};

/***jaybee***/
// cart with full item details, items deleted by admin are dropped
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId }).populate("items.item");
    if (!cart) {
      return messageHandler(res, 200, "Cart is empty", { items: [] });
    }
    const before = cart.items.length;
    cart.items = cart.items.filter((c) => c.item);
    if (cart.items.length !== before) {
      await cart.save();
    }
    return messageHandler(res, 200, "Cart fetched", cart);
  } catch (error) {
    console.error(error);
    return messageHandler(res, 500, "Error fetching cart");
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.body;
    const quantity = parseInt(req.body.quantity);
    if (!itemId || !quantity || quantity < 1 || quantity > 10) {
      return messageHandler(res, 400, "Quantity should be between 1 and 10");
    }
    const cart = await Cart.findOne({ user: req.userId });
    const cartItem = cart && cart.items.find((c) => c.item.toString() === itemId);
    if (!cartItem) {
      return messageHandler(res, 404, "Item is not in your cart");
    }
    cartItem.quantity = quantity;
    cart.updatedOn = Date.now();
    await cart.save();
    return messageHandler(res, 200, "Cart updated", cart);
  } catch (error) {
    console.error(error);
    return messageHandler(res, 500, "Error updating cart");
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      return messageHandler(res, 404, "Cart not found");
    }
    cart.items = cart.items.filter((c) => c.item.toString() !== itemId);
    cart.updatedOn = Date.now();
    await cart.save();
    return messageHandler(res, 200, "Item removed from cart", cart);
  } catch (error) {
    console.error(error);
    return messageHandler(res, 500, "Error removing item");
  }
};

/***jaybee***/
module.exports = { addToCart, getCart, updateCartItem, removeFromCart };
