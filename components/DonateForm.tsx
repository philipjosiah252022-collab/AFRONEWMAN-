"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { site } from "@/lib/site-config";

type Status = "idle" | "processing" | "success" | "error";

export default function DonateForm({
  suggestedAmounts,
}: {
  suggestedAmounts: number[];
}) {
  const [network, setNetwork] = useState(site.momo.networks[0].id);
  const [amount, setAmount] = useState<number | "">(100);
  const [customAmount, setCustomAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const finalAmount = customAmount ? Number(customAmount) : amount;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!finalAmount || !phone) return;
    setStatus("processing");

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ network, amount: finalAmount, phone, name }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-forest/10 bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-forest" size={40} />
        <h2 className="font-display text-2xl text-forest">
          Approve the Prompt on Your Phone
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-stone">
          We've sent a mobile money prompt to {phone}. Enter your PIN on
          your phone to complete the GHS {finalAmount} donation. Thank you
          for supporting our work.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-sm border border-forest px-5 py-2 text-xs font-bold uppercase tracking-wide text-forest hover:bg-forest hover:text-white"
        >
          Make Another Donation
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-sm border border-forest/10 bg-white p-6 sm:p-8"
    >
      <div>
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
          Select Network
        </label>
        <div className="grid grid-cols-3 gap-3">
          {site.momo.networks.map((n) => (
            <button
              type="button"
              key={n.id}
              onClick={() => setNetwork(n.id)}
              className={`rounded-sm border px-3 py-3 text-xs font-semibold transition-colors ${
                network === n.id
                  ? "border-forest bg-sage text-forest"
                  : "border-forest/15 text-stone hover:border-forest/40"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
          Amount (GHS)
        </label>
        <div className="grid grid-cols-4 gap-3">
          {suggestedAmounts.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => {
                setAmount(a);
                setCustomAmount("");
              }}
              className={`rounded-sm border px-3 py-3 text-sm font-bold transition-colors ${
                amount === a && !customAmount
                  ? "border-forest bg-sage text-forest"
                  : "border-forest/15 text-stone hover:border-forest/40"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={1}
          placeholder="Or enter a custom amount"
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          className="mt-3 w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
            Mobile Money Number
          </label>
          <input
            type="tel"
            required
            placeholder="024 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
            Your Name (optional)
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong starting the payment. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "processing" || !finalAmount || !phone}
        className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-gold/90 disabled:opacity-60"
      >
        {status === "processing" ? (
          <>
            <Loader2 size={14} className="animate-spin" /> Processing...
          </>
        ) : (
          `Donate GHS ${finalAmount || 0}`
        )}
      </button>

      <p className="text-center text-[11px] text-mist">
        This demo interface simulates a mobile money prompt. Connect a
        licensed provider (e.g. Paystack, Hubtel, or Flutterwave) to process
        live payments.
      </p>
    </form>
  );
}
