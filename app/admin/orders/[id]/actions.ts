"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { allowedTransitions, isOrderStatus } from "@/lib/admin/orders";
import { parseId } from "@/lib/admin/query";
import { prisma } from "@/lib/prisma";

export async function updateOrderStatus(
  _state: { message: string; error: boolean },
  form: FormData,
): Promise<{ message: string; error: boolean }> {
  await requireAdmin("/admin/orders");

  const id = parseId(String(form.get("orderId") ?? ""));
  const current = form.get("current");
  const next = form.get("next");
  if (!id || !isOrderStatus(current) || !isOrderStatus(next) || !allowedTransitions(current).includes(next)) {
    return { message: "Choose a valid status change.", error: true };
  }

  try {
    const result = await prisma.order.updateMany({
      where: { id, status: current },
      data: { status: next },
    });
    revalidatePath(`/admin/orders/${id}`);
    if (!result.count) return { message: "The order changed before it was saved. Review its current status.", error: true };
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    revalidatePath("/orders");
    return { message: "Order status updated.", error: false };
  } catch (error) {
    console.error("Order status update failed:", error);
    return { message: "Could not update the order status.", error: true };
  }
}
