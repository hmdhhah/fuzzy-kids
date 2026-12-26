"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";

export async function saveProductRequest(path: string, method: "POST" | "PATCH" | "DELETE", data?: object) {
  const response = await fetch(path, {
    method,
    ...(data && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }),
  });
  if (response.ok) return;
  const error: unknown = (await response.json().catch(() => null))?.error;
  throw new Error(typeof error === "string" ? error : "Could not save the product change.");
}

export function DeleteProduct({ id, name, successHref }: { id: number; name: string; successHref: string }) {
  const router = useRouter();
  const cancel = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setError("");
    setBusy(true);
    try {
      await saveProductRequest(`/api/products/${id}`, "DELETE");
      setOpen(false);
      if (location.pathname + location.search === successHref) router.refresh();
      else router.replace(successHref, { scroll: false });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not delete the product.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(value) => { if (!busy) { setOpen(value); setError(""); } }}>
      <DialogTrigger className="admin-button admin-button-danger" aria-label={`Delete ${name}`}>Delete</DialogTrigger>
      <DialogContent className="admin-product-dialog" showCloseButton={false} initialFocus={cancel}>
        <DialogHeader>
          <DialogTitle>Delete product</DialogTitle>
          <DialogDescription className="wrap-anywhere">
            Remove {name} from the catalog? This action is permanent. Existing order items retain their saved names and prices.
          </DialogDescription>
        </DialogHeader>
        {error && <p role="alert" className="admin-notice admin-notice-error">{error}</p>}
        <DialogFooter>
          <DialogClose ref={cancel} className="admin-button" disabled={busy}>Keep product</DialogClose>
          <button className="admin-button admin-button-danger" type="button" disabled={busy} onClick={remove}>
            {busy ? "Deleting…" : "Delete product"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AvailabilityControl({ id, available, name }: { id: number; available: boolean; name: string }) {
  const router = useRouter();
  const [refreshing, refresh] = useTransition();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function toggle() {
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      await saveProductRequest(`/api/products/${id}`, "PATCH", { available: !available });
      setSuccess(available ? "Marked unavailable." : "Marked available.");
      refresh(() => router.refresh());
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not update availability.");
    } finally {
      setBusy(false);
    }
  }

  const label = available ? "Mark unavailable" : "Mark available";
  return (
    <div>
      <button className="admin-button whitespace-nowrap" type="button" onClick={toggle} disabled={busy || refreshing} aria-label={`${label}: ${name}`}>
        {busy || refreshing ? "Saving…" : label}
      </button>
      {success && <p role="status" className="mt-1 text-xs text-emerald-800">{success}</p>}
      {error && <p role="alert" className="mt-1 text-xs text-rose-800">{error}</p>}
    </div>
  );
}
