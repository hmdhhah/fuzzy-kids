import "server-only";
import type { Prisma } from "@prisma/client";

const controls = /[\u0000-\u001f\u007f]/;

function validImage(value: string) {
  if (value.length > 2048) return false;
  if (/^\/(?:[\w.-]+\/)*[\w.-]+\.(?:jpe?g|png|webp|avif|gif)$/i.test(value)) {
    return !value.split("/").some((part) => part === "." || part === "..");
  }
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const url = URL.canParse(value) ? new URL(value) : null;
  const prefix = `/images/${project}/${dataset}/`;
  return Boolean(project && dataset && url?.origin === "https://cdn.sanity.io"
    && url.pathname.startsWith(prefix) && !url.search && !url.hash && !url.username && !url.password
    && /^[\w-]+\.(?:jpe?g|png|webp)$/i.test(url.pathname.slice(prefix.length)));
}

type Fields = Pick<Prisma.ProductCreateInput, "name" | "price" | "category" | "image" | "available" | "isNewArrival">;

export function validateProduct(body: unknown, partial: true): Partial<Fields>;
export function validateProduct(body: unknown, partial: false): Fields;
export function validateProduct(body: unknown, partial: boolean): Partial<Fields> {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Expected a product object.");
  const input = body as Record<string, unknown>;
  const values: Partial<Fields> = {};
  if (!partial || "name" in input) {
    if (typeof input.name !== "string" || !input.name.trim() || input.name.trim().length > 160 || controls.test(input.name)) {
      throw new Error("Enter a product name between 1 and 160 characters.");
    }
    values.name = input.name.trim();
  }
  if (!partial || "price" in input) {
    const price = typeof input.price === "string" || typeof input.price === "number" ? String(input.price).trim() : "";
    if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
      throw new Error("Enter a price from ₹0.01 to ₹999,999,999.99 with up to two decimal places.");
    }
    values.price = price;
  }
  if ("category" in input) {
    if (input.category !== null && (typeof input.category !== "string"
      || input.category.trim().length > 120 || controls.test(input.category))) {
      throw new Error("Enter a category of at most 120 characters.");
    }
    values.category = input.category?.trim() || null;
  }
  if ("image" in input) {
    if (input.image !== null && (typeof input.image !== "string"
      || controls.test(input.image) || (input.image.trim() && !validImage(input.image.trim())))) {
      throw new Error("Use an uploaded product image or an existing local image path.");
    }
    values.image = input.image?.trim() || null;
  }
  for (const key of ["available", "isNewArrival"] as const) {
    if (!(key in input)) continue;
    if (typeof input[key] !== "boolean") throw new Error(`${key} must be a boolean.`);
    values[key] = input[key];
  }
  if (!Object.keys(values).length) throw new Error("Provide at least one product field.");
  return values;
}
