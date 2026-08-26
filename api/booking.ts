type BookingRequest = {
  subject?: string;
  from_name?: string;
  replyto?: string;
  message?: string;
};

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const DESTINATION_EMAIL = "abbie.arumugam098@gmail.com";

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ success: false, message: "Method not allowed" }, {
      status: 405,
      headers: { Allow: "POST" },
    });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return Response.json({ success: false, message: "Booking service is not configured" }, { status: 500 });
  }

  let booking: BookingRequest;
  try {
    booking = await request.json() as BookingRequest;
  } catch {
    return Response.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        to_email: DESTINATION_EMAIL,
        subject: booking.subject,
        from_name: booking.from_name,
        replyto: booking.replyto,
        message: booking.message,
      }),
    });
    const result = await response.json();
    return Response.json(result, { status: response.ok ? 200 : 502 });
  } catch {
    return Response.json({ success: false, message: "Unable to contact the email service" }, { status: 502 });
  }
}
