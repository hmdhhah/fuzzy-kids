"use client";

import { useActionState } from "react";
import type { OrderStatus } from "@prisma/client";
import { updateOrderStatus } from "@/app/admin/orders/[id]/actions";

export default function OrderStatusForm({
  id, status, options,
}: {
  id: number;
  status: OrderStatus;
  options: readonly OrderStatus[];
}) {
  const [state, action, pending] = useActionState(updateOrderStatus, { message: "", error: false });
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="orderId" value={id} />
      <input type="hidden" name="current" value={status} />
      {options.length ? (
        <div className="admin-fields">
          <label className="admin-field grow">
            Next status
            <select name="next" className="admin-input" required defaultValue="" key={status} disabled={pending}>
              <option value="" disabled>Choose a status</option>
              {options.map((option) => <option key={option} value={option}>{option[0] + option.slice(1).toLowerCase()}</option>)}
            </select>
          </label>
          <button type="submit" className="admin-button admin-button-primary" disabled={pending}>
            {pending ? "Updating…" : "Update status"}
          </button>
        </div>
      ) : <p className="admin-muted text-sm">This order has reached its final status.</p>}
      {state.message && (
        <p role={state.error ? "alert" : "status"} className={`admin-notice ${state.error ? "admin-notice-error" : ""}`}>{state.message}</p>
      )}
    </form>
  );
}
