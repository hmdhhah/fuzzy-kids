import { productWriteDenied } from "@/lib/auth";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
export async function POST(request: Request) {
  const denied = await productWriteDenied(request);
  if (denied) return denied;

  const body = await request.json();

  const saved1 = await prisma.product.create({
    data: {
      name: body.name,
      price: body.price,
      available: body.available,
      image: body.image,
      category: body.category,
      isNewArrival: body.isNewArrival === true,

    },
  });
  return Response.json({
    message: "Product created successfully",
    data: saved1,
  });
}
