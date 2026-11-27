import { readJsonBody } from "@/lib/read-json-body";

const apiKey = process.env.RESEND_API_KEY;
const contactEmail = process.env.CONTACT_EMAIL;

const MAX_BODY_SIZE = 16 * 1024;

export async function POST(request) {
  // Enforce request body size limit
  const result = await readJsonBody(request, MAX_BODY_SIZE);

  if (!result.success) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  const data = result.data;

  // Validate overall data structure
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot spam protection
  if (typeof data.website !== "string" || data.website.length > 0) {
    return Response.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Extract expected properties
  const { name, email, subject, message } = data;

  // Validate data types
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Normalize input
  const cleanName = name.trim().replace(/[\r\n]/g, " ");
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim().replace(/[\r\n]/g, " ");
  const cleanMessage = message.trim();

  // Validate required fields
  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return Response.json(
      { error: "All fields are required." },
      { status: 400 },
    );
  }

  // Validate maximum lengths
  if (
    cleanName.length > 100 ||
    cleanEmail.length > 254 ||
    cleanSubject.length > 150 ||
    cleanMessage.length > 5000
  ) {
    return Response.json(
      { error: "One or more fields exceed the allowed length." },
      { status: 400 },
    );
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(cleanEmail)) {
    return Response.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  // Validate server-side configuration
  if (!apiKey || !contactEmail) {
    console.error(
      "Contact API configuration error: missing required environment variables.",
    );

    return Response.json(
      { error: "Contact service is temporarily unavailable." },
      { status: 500 },
    );
  }

  // Send email using Resend
  try {
    const { Resend } = await import("resend");

    const resend = new Resend(apiKey);

    const { data: emailData, error } = await resend.emails.send({
      from: "Wristwise <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: cleanEmail,
      subject: `Contact form: ${cleanSubject}`,
      text: `
New message from your Wristwise contact form.

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        { error: "Could not send your message. Please try again later." },
        { status: 500 },
      );
    }

    console.log("Contact email sent successfully:", emailData?.id);

    return Response.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Email sending failed:", error);

    return Response.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 },
    );
  }
}
