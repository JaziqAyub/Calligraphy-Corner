/***jaybee***/
// small helpers used on order pages (confirmation, my orders, admin orders)

// short order number people can tell us on call/insta (last 6 of the id)
export const orderNo = (id) => `#${String(id).slice(-6).toUpperCase()}`;

export const statusLabel = {
  pending: "Order placed",
  inTransit: "Shipped",
  completed: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export const orderDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// old orders only have one item in "item", new ones have the "items" list
export const orderItems = (order) =>
  order.items && order.items.length > 0 ? order.items : [];
