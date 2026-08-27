import { NextRequest, NextResponse } from "next/server";
import { sendFoundationEmail } from "@/lib/mailer";

/**
 * This route simulates initiating a mobile money charge.
 *
 * To go live, replace this logic with a call to a licensed Ghanaian
 * payment aggregator's API (e.g. Paystack Mobile Money charge, Hubtel
 * Receive Money, or Flutterwave Mobile Money), using their server SDK
 * and your merchant credentials stored as environment variables.
 */
export async function POST(req: NextRequest) {
  try {
    const { network, amount, phone, name } = await req.json();

    if (!network || !amount || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await sendFoundationEmail(
      `New Donation Started: GHS ${amount}`,
      `<h2>New Mobile Money Donation</h2>
       <p><strong>Donor:</strong> ${name || "Anonymous"}</p>
       <p><strong>Network:</strong> ${network}</p>
       <p><strong>Amount:</strong> GHS ${amount}</p>
       <p><strong>Phone:</strong> ${phone}</p>
       <p><em>Note: this was recorded from the website's demo donation flow and has not been verified against a live payment provider.</em></p>`
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
