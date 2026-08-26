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

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const DESTINATION_EMAIL = "abbie.arumugam098@gmail.com";
const UPSTREAM_TIMEOUT_MS = 8_000;

export default async function handler(request: VercelRequest, response: VercelResponse) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ success: false, message: "Method not allowed" });
  }

  const runtime = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  };
  const accessKey = runtime.process?.env?.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("Booking configuration error: WEB3FORMS_ACCESS_KEY is missing");
    return response.status(500).json({ success: false, message: "Booking service is not configured" });
  }

  const booking = request.body;
  if (!booking || typeof booking !== "object") {
    return response.status(400).json({ success: false, message: "Invalid request" });
  }

  try {
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), UPSTREAM_TIMEOUT_MS);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: timeoutController.signal,
        body: JSON.stringify({
          access_key: accessKey,
          to_email: DESTINATION_EMAIL,
          subject: booking.subject,
          from_name: booking.from_name,
          replyto: booking.replyto,
          message: booking.message,
        }),
      });
      const responseText = await response.text();
      let result: { success?: boolean; message?: string };
      try {
        result = JSON.parse(responseText) as { success?: boolean; message?: string };
      } catch {
        console.error("Web3Forms returned a non-JSON response", { status: response.status });
        return response.status(502).json({ success: false, message: "Email service returned an invalid response" });
      }
      if (!response.ok || !result.success) {
        console.error("Web3Forms booking failure", {
          status: response.status,
          message: result.message || "Provider rejected the request",
        });
        return response.status(502).json({
          success: false,
          message: result.message || "Email provider rejected the request",
        });
      }
      return response.status(200).json({ success: true });
    } finally {
      clearTimeout(timeoutId);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Web3Forms booking request error", {
      message,
    });
    return response.status(502).json({
      success: false,
      message: message === "This operation was aborted" ? "Email service timed out" : "Unable to contact the email service",
    });
  }
}
