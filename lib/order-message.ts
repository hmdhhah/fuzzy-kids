import { formatOrderReceipt } from "@/lib/formatOrderReceipt";
type OrderSummary = {
  orderNumber: string;
  currency: string;
  total: { toFixed: (places: number) => string };
  items: { productName: string; quantity: number; productPrice: OrderSummary["total"] }[];
};

export function storeWhatsAppNumber() {
  const number = process.env.WHATSAPP_STORE_NUMBER?.trim();
  return number && /^[1-9][0-9]{7,14}$/.test(number) ? number : null;
}

export function whatsappOrderUrl(number: string, order: OrderSummary) {
const message = formatOrderReceipt({
  orderNumber: order.orderNumber,
  items: order.items.map((item) => ({
    name: item.productName,
    price: Number(item.productPrice.toFixed(2)),
    quantity: item.quantity,
  })),
  total: Number(order.total),
});
  // const text = [
  //   `Hi Fuzzy Kids, I'd like to place order ${order.orderNumber}.`,
  //   ...order.items.map(({ productName, quantity, productPrice }) =>
  //     `${quantity} × ${productName} @ ${order.currency} ${productPrice.toFixed(2)}`,
  //   ),
  //   `Total: ${order.currency} ${order.total.toFixed(2)}`,
  // ].join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
