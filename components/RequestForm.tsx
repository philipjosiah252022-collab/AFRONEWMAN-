"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function RequestForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/request-support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-forest/15 bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-forest" size={40} />
        <h2 className="font-display text-2xl text-forest">Request Received</h2>
        <p className="mt-2 text-sm text-stone">
          Thank you. Our team has been notified and will follow up with you
          shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-sm border border-forest px-5 py-2 text-xs font-bold uppercase tracking-wide text-forest hover:bg-forest hover:text-white"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-sm border border-forest/10 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your Name" name="staffName" required />
        <Field label="Hospital / Ward" name="hospitalWard" required />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" name="staffPhone" type="tel" required />
        <Field label="Email (optional)" name="staffEmail" type="email" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Patient / Family Name" name="patientName" required />
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
            Type of Support Needed
          </label>
          <select
            name="supportType"
            required
            className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
          >
            <option value="">Select an option</option>
            <option>Medical bill / hospital fee</option>
            <option>Medication</option>
            <option>Baby essentials</option>
            <option>Transport support</option>
            <option>Nutrition support</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
          Describe the Situation
        </label>
        <textarea
          name="details"
          required
          rows={5}
          placeholder="Briefly describe the family's situation and the support requested..."
          className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
        />
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
          Estimated Amount Needed (GHS, if known)
        </label>
        <input
          name="amount"
          type="text"
          placeholder="e.g. GHS 500"
          className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
        />
      </div>

      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-red-700">
          <AlertCircle size={16} /> Something went wrong. Please try again or
          call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-forest-mid disabled:opacity-60"
      >
        <Send size={14} />
        {status === "loading" ? "Sending..." : "Submit Request"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-forest">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-forest/20 bg-cream px-3 py-2.5 text-sm text-ink focus:border-forest"
      />
    </div>
  );
}
