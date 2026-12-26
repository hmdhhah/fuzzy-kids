import { formatOrderNumber } from "@/lib/order-number";

type ReceiptItem = {
  name: string;
  price: number;
  quantity: number;
};

type ReceiptOrder = {
  orderId: number;
  items: ReceiptItem[];
  total: number;
};

export function formatOrderReceipt(order: ReceiptOrder) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);

  const divider = "━━━━━━━━━━━━━━━━━━━━";

  const items = order.items
    .map(
      (item, index) =>
        `*${index + 1}. ${item.name}*\n` +
        `${item.quantity} × ${formatPrice(item.price)} = ` +
        `${formatPrice(item.price * item.quantity)}`
    )
    .join("\n\n");

  const totalQuantity = order.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return [
    "*FUZZY KIDS*",
    divider,
    "*ORDER RECEIPT*",
    formatOrderNumber(order.orderId),
    divider,
    items,
    divider,
    `Total items: ${totalQuantity}`,
    `*Grand total: ${formatPrice(order.total)}*`,
    divider,
    "Order status: Pending confirmation",
    "",
    "_Please confirm my order. Thank you!_",
  ].join("\n");
}
