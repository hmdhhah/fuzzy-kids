import { productWriteDenied } from "@/lib/auth";
import { BodyTooLargeError, limitBody } from "@/lib/admin/request-body";
import { createClient } from "next-sanity";

const maxImageBytes = 4 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

function formatMatches(image: Buffer, type: string) {
  if (type === "image/jpeg") return image.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  if (type === "image/png") return image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  return image.toString("ascii", 0, 4) === "RIFF" && image.toString("ascii", 8, 12) === "WEBP";
}

export async function POST(request: Request) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;

  let form: FormData;
  try {
    form = await limitBody(request, maxImageBytes + 4096).formData();
  } catch (error) {
    return error instanceof BodyTooLargeError
      ? Response.json({ error: "Choose an image up to 4 MB." }, { status: 413 })
      : Response.json({ error: "Provide a valid image upload." }, { status: 400 });
  }

  const image = form?.get("image");
  if (!(image instanceof File) || image.size === 0 || !allowedTypes.has(image.type)) {
    return Response.json({ error: "Choose a JPEG, PNG, or WebP image." }, { status: 400 });
  }
  if (image.size > maxImageBytes) {
    return Response.json({ error: "Choose an image up to 4 MB." }, { status: 413 });
  }

  const bytes = Buffer.from(await image.arrayBuffer());
  if (!formatMatches(bytes, image.type)) {
    return Response.json({ error: "The file does not match its image type." }, { status: 400 });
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
    const asset = await client.assets.upload("image", bytes, {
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
