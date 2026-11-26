import { submissionSchema, enquiryUnavailable, type Enquiry } from "./enquiry.ts";

const byteLimit = 16_384;

function response(status: number, message: string, errors?: object) {
  return Response.json({ message, errors }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(request: Request) {
  const length = request.headers.get("content-length");
  if (length !== null && Number(length) > byteLimit) return { tooLarge: true };
  const reader = request.body?.getReader();
  if (!reader) return {};

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  const timer = setTimeout(() => { void reader.cancel().catch(() => {}); }, 5000);
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > byteLimit) {
        void reader.cancel().catch(() => {});
        return { tooLarge: true };
      }
      text += decoder.decode(value, { stream: true });
    }
    if (size !== Number(length ?? size)) return {};
    return { body: JSON.parse(text + decoder.decode()) as unknown };
  } catch {
    return {};
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
}

type EnquiryDelivery = {
  origin: string;
  verify(token: string): Promise<boolean>;
  send(enquiry: Enquiry, requestId: string): Promise<void>;
};

export async function handleEnquiry(request: Request, delivery?: EnquiryDelivery) {
  if (!delivery) return response(503, enquiryUnavailable);
  const expectedHost = new URL(delivery.origin).host;
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (request.headers.get("origin") !== delivery.origin || host.toLowerCase() !== expectedHost) {
    return response(403, "Use the quotation form on this website.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return response(415, "Use the online form to send your enquiry.");
  }

  const { tooLarge, body } = await readBody(request);
  if (tooLarge) return response(413, "Your enquiry is too large. Please shorten your message.");
  const result = submissionSchema.safeParse(body);
  if (!result.success) {
    const errors = result.error.issues.filter(({ path }) => path[0] === "enquiry" && typeof path[1] === "string");
    const fieldErrors: Record<string, string[]> = {};
    for (const { path, message } of errors) (fieldErrors[String(path[1])] ??= []).push(message);
    return response(400, errors.length ? "Check the highlighted fields." : "Check the form and complete a fresh verification.", fieldErrors);
  }

  const { enquiry, token, requestId } = result.data;
  try {
    if (!await delivery.verify(token)) return response(403, "Please complete a fresh verification and try again.");
  } catch {
    console.error("Enquiry verification unavailable");
    return response(503, "Verification is temporarily unavailable. Please try again later.");
  }
  try {
    await delivery.send(enquiry, requestId);
    return response(200, "Thank you. Your enquiry has been submitted.");
  } catch {
    console.error("Enquiry delivery unavailable");
    return response(502, "We couldn’t confirm submission. Please retry or use another contact option.");
  }
}
