import { NextRequest, NextResponse } from "next/server";

const INQUIRY_LABELS: Record<string, string> = {
  volunteer: "Join Seva Champions",
  beneficiary: "Divyanga Seva Kendra Support",
  csr: "CSR / Institutional Partnership",
  "eye-camp": "Drishti Eye Camp",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const district =
      typeof body?.district === "string" && body.district.trim()
        ? body.district.trim()
        : "Karnataka";
    const inquiryTypeKey =
      typeof body?.inquiryType === "string" ? body.inquiryType : "volunteer";
    const programInterest =
      typeof body?.programInterest === "string"
        ? body.programInterest.trim()
        : "General";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid contact phone number." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { error: "Please include a short message describing your request." },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const referenceId = `SKM-${randomCode}`;
    const submittedAt = new Date().toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    return NextResponse.json(
      {
        ok: true,
        receipt: {
          referenceId,
          name,
          email,
          district,
          programInterest,
          inquiryType: INQUIRY_LABELS[inquiryTypeKey] ?? "General Inquiry",
          submittedAt,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
