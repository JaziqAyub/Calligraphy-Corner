/***jaybee***/
// price of one piece after discount, same as backend (orderController)
export const finalPrice = (item) =>
  Math.round(item.itemCost - item.itemCost * ((item.discount || 0) / 100));

// same categories as the shop filter (UserShop), admin picks from these
export const categories = ["Big Canvas", "Small Canvas", "Bookmarks & Calendars"];

// first picture of the item (old items have picUrls as string)
export const itemPic = (item) =>
  Array.isArray(item.picUrls) ? item.picUrls[0] : item.picUrls;
