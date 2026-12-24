export async function uploadProductImage(image: File): Promise<string> {
  const form = new FormData();
  form.set("image", image);

  const response = await fetch("/api/products/image", { method: "POST", body: form });
  const result = await response.json().catch(() => null);
  if (!response.ok || typeof result?.url !== "string") {
    throw new Error(result?.error ?? "Could not upload the product image.");
  }
  return result.url;
}
