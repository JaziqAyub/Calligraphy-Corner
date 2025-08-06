const { Item } = require("../models/itemModel");
const { User } = require("../models/userModel");
const { messageHandler } = require("../utils/messageHandler");

const createItem = async (req, res) => {
  try {
    /***jaybee***/
    // admin check is done by isAdmin middleware on the route now (no hardcoded admin id)
    const userId = req.userId;
    const user = await User.findById(userId)
    const { itemTitle, itemCost, discount, description, category, role } =
      req.body;
    if (!itemTitle || !itemCost || !description ) {
      return messageHandler(res, 400, "All details of items requireed");
    }
    /***jaybee***/
    if (Number(itemCost) <= 0 || Number(discount || 0) < 0 || Number(discount || 0) > 100) {
      return messageHandler(res, 400, "Cost should be more than 0 and discount between 0 and 100");
    }
    const newItem = await Item({
      //getting Item from itemModel cause its its schema
      itemTitle,
      itemCreator: user._id,
      itemCost,
      discount,
      description,
      category,
      role,
    });
    await newItem.save(); //new because this is instance of already made Item
    if (newItem) {
      user.items.push(newItem._id)
      await user.save()
      return messageHandler(res, 200, "Item created successfuly", newItem);
    }
  } catch (error) {
    console.log(error);
    messageHandler(res, 500, "Server Error");
  }
};

const getAllItems = async (req, res) => {
  try {
    /***jaybee***/
    const items = await Item.find().sort({ createdOn: -1 });
    if (items) {
      messageHandler(
        res,
        200,
        "All items that have been created are as under:-",
        items
      );
    }
  } catch (error) {
    console.log(error);
    messageHandler(res, 500, "Server error");
  }
};

const getItemById = async (req, res) => {
  try {
    const { itemId } = req.query;
    const item = await Item.findById(itemId);
    if (!item) {
      return messageHandler(res, 404, "Item not found");
    }
    return messageHandler(res, 200, "Item found", item);
  } catch (error) {
    console.log(error);
    /***jaybee***/
    // toast is frontend only, here we just send the error back (bad id = CastError)
    if (error.name === "CastError") {
      return messageHandler(res, 404, "Item not found");
    }
    return messageHandler(res, 500, "Server error");
  }
};

const editItemById = async (req, res) => {
  try {
    const { itemId } = req.query;
    const userId = req.userId;
    const user = await User.findById(userId);
    const item = await Item.findById(itemId);
    if (!item) {
      return messageHandler(res, 404, "Item not found");
    }
    if (!user) {
      return messageHandler(res, 404, "User not found");
    }
    /***jaybee***/
    if (item.itemCreator && item.itemCreator.toString() !== userId) {
      return messageHandler(
        res,
        403,
        "You cannot edit the service, unaothorised to edit."
      );
    }
    const { itemTitle, itemCost, description, category, discount } = req.body;

    /***jaybee***/
    // discount can be 0, so checking it seperately
    if (!itemTitle || !itemCost || discount === undefined || discount === "" || !description || !category) {
      return messageHandler(res, 400, "All details of items requireed");
    }
    if (Number(itemCost) <= 0 || Number(discount) < 0 || Number(discount) > 100) {
      return messageHandler(res, 400, "Cost should be more than 0 and discount between 0 and 100");
    }

    item.itemTitle = itemTitle;
    item.itemCost = itemCost;
    item.discount = discount;
    item.description = description;
    item.category = category;
    /***jaybee***/
    item.updatedOn = Date.now();
    const updateService = await item.save();
    if (updateService) {
      return messageHandler(res, 200, "Updated Successfuly");
    }
    // another method which is fast
    // const editItem = await Item.findByIdAndUpdate(item, {
    //   itemTitle, itemCost, description, category
    // })
    // const updateService = await Item.findByIdAndUpdate(itemId)
    // if (editItem){
    //   return messageHandler(res, 200, "Updated Successfuly");

    // }
  } catch (error) {
    console.log(error);
    /***jaybee***/
    return messageHandler(res, 500, "Server error");
  }
};

const deleteItemById = async (req, res) => {
  try {
    const { itemId } = req.params;
    const item = await Item.findByIdAndDelete(itemId);
    if (!item) {
      return messageHandler(res, 404, "Item not found");
    }
    /***jaybee***/
    // remove it from the creators items list too
    await User.findByIdAndUpdate(item.itemCreator, { $pull: { items: item._id } });
    return messageHandler(res, 200, "Item Deleted");
  } catch (error) {
    console.log(error);
    /***jaybee***/
    return messageHandler(res, 500, "Server error");
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  editItemById,
  deleteItemById,
};
