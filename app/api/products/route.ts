import { productWriteDenied } from "@/lib/auth";
import { validateProduct } from "@/lib/admin/product-input";
import { productJson } from "@/lib/admin/request-body";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return Response.json(await prisma.product.findMany({ orderBy: { createdAt: "desc" } }));
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;
  const body = await productJson(request);
  if (body instanceof Response) return body;

  let data;
  try {
    data = validateProduct(body.data, false);
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }

  try {
    const product = await prisma.product.create({ data });
    return Response.json({ message: "Product created successfully", data: product }, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);
    return Response.json({ error: "Could not create the product." }, { status: 500 });
  }
}
