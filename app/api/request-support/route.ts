import { NextRequest, NextResponse } from "next/server";
import { sendFoundationEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      staffName,
      hospitalWard,
      staffPhone,
      staffEmail,
      patientName,
      supportType,
      details,
      amount,
    } = body;

    if (!staffName || !hospitalWard || !staffPhone || !patientName || !supportType || !details) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const html = `
      <h2>New Support Request</h2>
      <p><strong>Submitted by:</strong> ${staffName} (${hospitalWard})</p>
      <p><strong>Phone:</strong> ${staffPhone}</p>
      <p><strong>Email:</strong> ${staffEmail || "—"}</p>
      <hr />
      <p><strong>Patient / Family:</strong> ${patientName}</p>
      <p><strong>Type of Support:</strong> ${supportType}</p>
      <p><strong>Estimated Amount:</strong> ${amount || "Not specified"}</p>
      <p><strong>Details:</strong><br/>${String(details).replace(/\n/g, "<br/>")}</p>
    `;

    await sendFoundationEmail(`Support Request: ${patientName}`, html);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
