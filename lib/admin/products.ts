import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { categoryKey } from "@/lib/categories";
import { matchText, paginate, queryValue, type Query } from "./query";

const sorts = {
  newest: [{ createdAt: "desc" }, { id: "desc" }],
  name: [{ name: "asc" }, { id: "asc" }],
  priceAsc: [{ price: "asc" }, { id: "asc" }],
  priceDesc: [{ price: "desc" }, { id: "desc" }],
} satisfies Record<string, Prisma.ProductOrderByWithRelationInput[]>;

const categoryExpression = Prisma.sql`NULLIF(LOWER(BTRIM(category)), '')`;

export type CategoryCount = {
  key: string | null;
  name: string | null;
  total: number;
  available: number;
};

export function getCategories() {
  return prisma.$queryRaw<CategoryCount[]>`
    SELECT ${categoryExpression} AS key, MIN(NULLIF(BTRIM(category), '')) AS name,
      COUNT(*)::int AS total, COUNT(*) FILTER (WHERE available)::int AS available
    FROM "Product"
    GROUP BY ${categoryExpression}
    ORDER BY name NULLS LAST
  `;
}

const productSelect = {
  id: true,
  name: true,
  price: true,
  category: true,
  image: true,
  available: true,
  isNewArrival: true,
} satisfies Prisma.ProductSelect;

export function getProduct(id: number) {
  return prisma.product.findUnique({ where: { id }, select: productSelect });
}

export async function listProducts(query: Query, inventory: boolean) {
  const q = queryValue(query, "q");
  const categoryFilter = queryValue(query, "category", 130);
  const category = categoryFilter.startsWith("label:") ? categoryKey(categoryFilter.slice(6)) : "";
  const uncategorized = categoryFilter === "unassigned";
  const availability = queryValue(query, "availability");
  const arrival = inventory ? "" : queryValue(query, "arrival");
  const sort = queryValue(query, "sort");
  const orderBy = sort === "name" || sort === "priceAsc" || sort === "priceDesc" ? sorts[sort] : sorts.newest;
  const matchingCategories = category || uncategorized
    ? await prisma.$queryRaw<{ category: string }[]>`
        SELECT DISTINCT category FROM "Product"
        WHERE category IS NOT NULL AND ${uncategorized
          ? Prisma.sql`${categoryExpression} IS NULL`
          : Prisma.sql`${categoryExpression} = ${category}`}
      `
    : [];
  const values = matchingCategories.map((row) => row.category);

  const where: Prisma.ProductWhereInput = {
    ...(q && { name: matchText(q) }),
    ...(uncategorized
      ? { OR: [{ category: null }, { category: { in: values } }] }
      : category ? { category: { in: values } } : {}),
    ...(availability === "available" && { available: true }),
    ...(availability === "unavailable" && { available: false }),
    ...(arrival === "new" && { isNewArrival: true }),
    ...(arrival === "standard" && { isNewArrival: false }),
  };

  return paginate(query, prisma.product.count({ where }), (paging) =>
    prisma.product.findMany({
      where,
      ...paging,
      orderBy,
      select: productSelect,
    }),
  );
}
