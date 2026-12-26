export function formatOrderNumber(id: number) {
  return `Order #${String(id).padStart(6, "0")}`;
}
