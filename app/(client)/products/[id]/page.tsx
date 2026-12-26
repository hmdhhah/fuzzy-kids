import Link from "next/link";
import ProductDetail from "@/components/ProductDetail";
import styles from "@/components/ProductDetail.module.css";
import { parseId } from "@/lib/admin/query";
import { prisma } from "@/lib/prisma";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) return <ProductState message="Product not found." />;

  let product;
  try {
    product = await prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        price: true,
        available: true,
        image: true,
        category: true,
        options: true,
      },
    });
  } catch (error) {
    console.error("Failed to load product details:", error);
    return <ProductState message="Could not load this product. Please try again." />;
  }

  if (!product) return <ProductState message="Product not found." />;

  return (
    <ProductDetail
      key={product.id}
      product={{ ...product, price: product.price.toString() }}
    />
  );
}

function ProductState({ message }: { message: string }) {
  return (
    <main className={styles.state}>
      <div>
        <p className="text-lg font-medium">{message}</p>
        <Link
          href="/shop"
          className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-[var(--pink-dark)]"
        >
          Back to shop
        </Link>
      </div>
    </main>
  );
}
