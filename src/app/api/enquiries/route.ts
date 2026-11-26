import { createHash } from "node:crypto";
import { Resend } from "resend";
import { services } from "@/content/home";
import { enquiryAction } from "@/lib/enquiry";
import { handleEnquiry } from "@/lib/enquiry-handler";
import { enquirySettings } from "@/lib/site-config";

export async function POST(request: Request) {
  const settings = enquirySettings();
  if (!settings) return handleEnquiry(request);
  return handleEnquiry(request, {
    origin: settings.origin,
    async verify(token) {
      const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: settings.secret, response: token }),
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      });
      if (!result.ok) throw new Error("Verification endpoint unavailable");
      const { success, hostname, action, "error-codes": codes } = await result.json();
      if (Array.isArray(codes) && codes.some((code) => code === "internal-error" || code === "invalid-input-secret" || code === "missing-input-secret")) {
        throw new Error("Verification service unavailable");
      }
      return success === true && hostname === settings.hostname && action === enquiryAction;
    },
    async send(enquiry, requestId) {
      const { fullName, phone, email, service, location, message } = enquiry;
      const key = createHash("sha256").update(JSON.stringify([requestId, enquiry])).digest("hex");
      const { data, error } = await new Resend(settings.apiKey).emails.send({
        from: settings.sender,
        to: settings.recipient,
        replyTo: email || undefined,
        subject: "New website quotation enquiry",
        text: [
          `Name: ${fullName}`, `Phone: ${phone}`, `Email: ${email || "Not supplied"}`,
          `Service: ${services.find(({ id }) => id === service)?.name}`, `Site location: ${location}`, "", message,
        ].join("\n"),
      }, { idempotencyKey: `quotation/${key}`, signal: AbortSignal.timeout(7000) });
      if (error || !data?.id) throw new Error("Provider did not accept the enquiry");
    },
  });
}
