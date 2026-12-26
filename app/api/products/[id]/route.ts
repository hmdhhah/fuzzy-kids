import { Prisma } from "@prisma/client";
import { productWriteDenied } from "@/lib/auth";
import { validateProduct } from "@/lib/admin/product-input";
import { parseId } from "@/lib/admin/query";
import { productJson } from "@/lib/admin/request-body";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

function invalidId() {
  return Response.json({ error: "Invalid product ID." }, { status: 400 });
}

function missingProduct() {
  return Response.json({ error: "Product not found." }, { status: 404 });
}

function mutationError(error: unknown) {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") return missingProduct();
  console.error("Product mutation failed:", error);
  return Response.json({ error: "Could not save the product change." }, { status: 500 });
}

export async function PATCH(request: Request, { params }: Context) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return invalidId();
  const body = await productJson(request);
  if (body instanceof Response) return body;

  let data;
  try {
    data = validateProduct(body.data, true);
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }

  try {
    return Response.json(await prisma.product.update({ where: { id }, data }));
  } catch (error) {
    return mutationError(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return invalidId();

  try {
    await prisma.product.delete({ where: { id } });
    return Response.json({ message: "Product deleted" });
  } catch (error) {
    return mutationError(error);
  }
}

export async function GET(_request: Request, { params }: Context) {
  const id = parseId((await params).id);
  if (!id) return invalidId();

  try {
    const product = await prisma.product.findUnique({ where: { id } });
    return product ? Response.json(product) : missingProduct();
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return Response.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
