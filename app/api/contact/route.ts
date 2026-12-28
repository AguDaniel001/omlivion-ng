import { Resend } from "resend";
import {
  getInternalInquiryEmail,
  getVisitorConfirmationEmail,
} from "@/lib/email-templates";

interface ContactPayload {
  companyName?: string;
  yourName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  projectDetails?: string;
  website?: string;
}

function isContactPayload(value: unknown): value is ContactPayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const payload = value as Record<string, unknown>;
  return (
    ["companyName", "yourName", "phoneNumber", "emailAddress", "projectDetails", "website"]
      .every((field) => payload[field] === undefined || typeof payload[field] === "string")
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!isContactPayload(payload)) {
    return Response.json({ message: "Missing required fields." }, { status: 400 });
  }

  if (payload.website) {
    return Response.json({ success: true, message: "Message received" });
  }

  if (
    !payload.yourName?.trim() ||
    !payload.emailAddress?.trim() ||
    !payload.projectDetails?.trim()
  ) {
    return Response.json({ message: "Missing required fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is missing from environment variables");
    return Response.json(
      { message: "Email service is not configured." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const fromEmail = "Omlivion <hello@omlivion.com>";
  const toEmail = process.env.CONTACT_EMAIL || "hello@omlivion.com";

  try {
    const internal = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `${payload.yourName} Submitted a Project Request`,
      replyTo: payload.emailAddress,
      html: getInternalInquiryEmail({
        companyName: payload.companyName,
        yourName: payload.yourName,
        emailAddress: payload.emailAddress,
        phoneNumber: payload.phoneNumber,
        projectDetails: payload.projectDetails,
      }),
    });

    if (internal.error) {
      console.error("Resend error (internal):", internal.error);
      return Response.json(
        { message: "There was a problem sending your message." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error sending project inquiry:", error);
    return Response.json(
      { message: "There was a problem sending your message." },
      { status: 500 },
    );
  }

  try {
    const followUp = await resend.emails.send({
      from: fromEmail,
      to: [payload.emailAddress],
      subject: "We've received your brief!",
      html: getVisitorConfirmationEmail(payload.yourName),
    });

    if (followUp.error) {
      console.error("Resend error (follow-up):", followUp.error);
    }
  } catch (error) {
    console.error("Error sending visitor confirmation:", error);
  }

  return Response.json({ success: true });
}
