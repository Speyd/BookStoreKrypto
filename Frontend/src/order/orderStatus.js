export const ORDER_STATUS = {
  0: { label: "Pending Payment", className: "pending" },
  1: { label: "Paid", className: "paid" },
  2: { label: "Cancelled", className: "cancelled" }
};

export const getOrderStatus = (status) => {
  return ORDER_STATUS[status] || {
    label: "Unknown",
    className: "unknown"
  };
};