import "server-only";

export class BodyTooLargeError extends Error {}

export function limitBody(request: Request, maxBytes: number) {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new BodyTooLargeError();
  let size = 0;
  const stream = request.body?.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      size += chunk.byteLength;
      if (size > maxBytes) throw new BodyTooLargeError();
      controller.enqueue(chunk);
    },
  }));
  return new Response(stream, { headers: request.headers });
}

export async function productJson(request: Request): Promise<{ data: unknown } | Response> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  try {
    const data: unknown = await limitBody(request, 8_192).json();
    return { data };
  } catch (error) {
    return error instanceof BodyTooLargeError
      ? Response.json({ error: "Product data is too large." }, { status: 413 })
      : Response.json({ error: "Invalid JSON." }, { status: 400 });
  }
}
