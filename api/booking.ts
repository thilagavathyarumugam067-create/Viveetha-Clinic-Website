type BookingRequest = {
  subject?: string;
  from_name?: string;
  replyto?: string;
  message?: string;
};

type VercelRequest = {
  method?: string;
  body?: BookingRequest;
};

type VercelResponse = {
  status: (statusCode: number) => VercelResponse;
  setHeader: (name: string, value: string) => VercelResponse;
  json: (body: unknown) => VercelResponse;
};

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_DESTINATION_EMAIL = "abbie.arumugam098@gmail.com";

export default async function handler(request: VercelRequest, response: VercelResponse) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ success: false, message: "Method not allowed" });
  }

  const runtime = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  };
  const apiKey = runtime.process?.env?.RESEND_API_KEY;
  const fromEmail = runtime.process?.env?.RESEND_FROM_EMAIL;
  const destinationEmails = (runtime.process?.env?.RESEND_TO_EMAILS || DEFAULT_DESTINATION_EMAIL)
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);
  if (!apiKey || !fromEmail) {
    console.error("Booking configuration error: RESEND_API_KEY or RESEND_FROM_EMAIL is missing");
    return response.status(500).json({ success: false, message: "Booking service is not configured" });
  }

  const booking = request.body;
  if (!booking || typeof booking !== "object") {
    return response.status(400).json({ success: false, message: "Invalid request" });
  }

  try {
    const upstreamResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: destinationEmails,
        subject: booking.subject,
        reply_to: booking.replyto,
        text: booking.message,
      }),
    });
    const responseText = await upstreamResponse.text();
    let result: { id?: string; message?: string };
    try {
      result = JSON.parse(responseText) as { id?: string; message?: string };
    } catch {
      const contentType = upstreamResponse.headers.get("content-type") || "unknown";
      console.error("Resend returned a non-JSON response", {
        status: upstreamResponse.status,
        contentType,
        preview: responseText.slice(0, 160),
      });
      return response.status(502).json({
        success: false,
        message: `Email service returned an invalid response (${upstreamResponse.status})`,
      });
    }
    if (!upstreamResponse.ok || !result.id) {
      console.error("Resend booking failure", {
        status: upstreamResponse.status,
        message: result.message || "Provider rejected the request",
      });
      return response.status(502).json({
        success: false,
        message: result.message || "Email provider rejected the request",
      });
    }
    console.info("Resend booking sent", { id: result.id });
    return response.status(200).json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Resend booking request error", {
      message,
    });
    return response.status(502).json({
      success: false,
      message: message === "This operation was aborted" ? "Email service timed out" : "Unable to contact the email service",
    });
  }
}
