/***jaybee***/
// checks the add / edit item form before sending, each error shows under its field
export const checkItem = (data) => {
  const errors = {};
  if (!String(data.itemTitle || "").trim()) {
    errors.itemTitle = "Write the item name";
  }
  if (!String(data.description || "").trim()) {
    errors.description = "Write a short description";
  }
  const cost = Number(data.itemCost);
  if (!data.itemCost || isNaN(cost) || cost <= 0) {
    errors.itemCost = "Write a price above 0";
  }
  const discount = Number(data.discount || 0);
  if (isNaN(discount) || discount < 0 || discount > 100) {
    errors.discount = "Write a discount from 0 to 100";
  }
  if (!data.category) {
    errors.category = "Pick a category";
  }
  return errors;
};

// puts the cursor in the first field that has an error
export const focusFirstError = (errors, prefix) => {
  const first = Object.keys(errors)[0];
  if (first) {
    const field = document.getElementById(`${prefix}-${first}`);
    if (field) field.focus();
  }
};
