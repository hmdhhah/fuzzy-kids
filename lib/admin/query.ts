export type Query = Record<string, string | string[] | undefined>;

export function queryValue(query: Query, key: string, limit = 120) {
  const value = query[key];
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export function matchText(value: string) {
  return { contains: value.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" as const };
}

export function parseId(value: string) {
  if (!/^[1-9]\d{0,9}$/.test(value)) return null;
  const id = Number(value);
  return id <= 2_147_483_647 ? id : null;
}

const pageSize = 20;

export async function paginate<T>(
  query: Query,
  count: Promise<number>,
  load: (paging: { skip: number; take: number }) => Promise<T[]>,
) {
  const total = await count;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const index = Math.min(parseId(queryValue(query, "page", 12)) ?? 1, pages);
  const rows = await load({ skip: (index - 1) * pageSize, take: pageSize });
  return { rows, total, pages, index };
}
