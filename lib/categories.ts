//Category grouping and minimum price calculation

export type CategoryProduct = {
  category?: string | null;
  available: boolean;
  image?: string | null;
  price: number | string;
};

export type Category = {
  key: string;
  name: string;
  image?: string | null;
  price: number;
};

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price: number) {
  return rupees.format(price);
}

export function categoryKey(category?: string | null) {
  return category?.trim().toLowerCase() ?? "";
}

export function getCategories(
  products: CategoryProduct[]
): Category[] {
  const categories = new Map<string, Category>();

  for (const product of products) {
    const name = product.category?.trim();

    if (!product.available || !name) continue;

    const price = Number(product.price);

    if (!Number.isFinite(price) || price < 0) continue;

    const key = categoryKey(name);
    const existing = categories.get(key);

    if (!existing) {
      categories.set(key, {
        key,
        name,
        image: product.image,
        price,
      });
    } else {
      existing.image ||= product.image;
      existing.price = Math.min(existing.price, price);
    }
  }

  return Array.from(categories.values());
}