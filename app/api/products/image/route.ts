import { productWriteDenied } from "@/lib/auth";
import { createClient } from "next-sanity";

const maxImageBytes = 4 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;

  if (Number(request.headers.get("content-length")) > maxImageBytes + 4096) {
    return Response.json({ error: "Choose an image up to 4 MB." }, { status: 413 });
  }

  const form = await request.formData().catch(() => null);
  const image = form?.get("image");
  if (!(image instanceof File) || image.size === 0 || !allowedTypes.has(image.type)) {
    return Response.json({ error: "Choose a JPEG, PNG, or WebP image." }, { status: 400 });
  }
  if (image.size > maxImageBytes) {
    return Response.json({ error: "Choose an image up to 4 MB." }, { status: 413 });
  }

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !dataset || !token) {
    return Response.json({ error: "Product image storage is not configured." }, { status: 503 });
  }

  try {
    const client = createClient({
      projectId,
      dataset,
      token,
      apiVersion: "2026-11-28",
      useCdn: false,
    });
    const asset = await client.assets.upload("image", Buffer.from(await image.arrayBuffer()), {
      contentType: image.type,
    });
    if (!allowedTypes.has(asset.mimeType)) {
      return Response.json({ error: "Choose a JPEG, PNG, or WebP image." }, { status: 400 });
    }
    return Response.json({ url: asset.url }, { status: 201 });
  } catch {
    return Response.json({ error: "Could not upload the product image." }, { status: 502 });
  }
}
