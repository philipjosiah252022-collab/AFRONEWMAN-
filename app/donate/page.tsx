import DonateForm from "@/components/DonateForm";
import { site } from "@/lib/site-config";
import { HeartHandshake, ShieldCheck, Smartphone } from "lucide-react";

const amounts = [50, 100, 250, 500];

export default function DonatePage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <HeartHandshake className="mx-auto mb-3 text-gold" size={32} />
        <span className="section-label text-gold/90">Give</span>
        <h1 className="mt-2 font-display text-4xl">Donate via Mobile Money</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          Your gift helps us reach mothers and children in Accra's hospitals
          with practical, life-changing support.
        </p>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_380px]">
          <DonateForm suggestedAmounts={amounts} />

          <aside className="space-y-5">
            <div className="rounded-sm border border-forest/10 bg-white p-6">
              <Smartphone className="mb-2 text-gold" size={20} />
              <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
                Merchant Details
              </h3>
              <p className="mt-2 text-sm text-stone">
                Registered name:{" "}
                <span className="font-semibold text-ink">
                  {site.momo.merchantName}
                </span>
              </p>
              <p className="mt-1 text-sm text-stone">
                Number:{" "}
                <span className="font-semibold text-ink">
                  {site.momo.number}
                </span>
              </p>
            </div>

            <div className="rounded-sm border border-forest/10 bg-white p-6">
              <ShieldCheck className="mb-2 text-gold" size={20} />
              <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
                How It Works
              </h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-stone">
                <li>Choose your network and enter an amount.</li>
                <li>Confirm your details and submit.</li>
                <li>
                  Approve the prompt on your phone from your mobile money
                  provider.
                </li>
                <li>You'll receive a confirmation from the foundation.</li>
              </ol>
            </div>

            <p className="text-xs text-mist">
              Prefer to give another way? Reach us at {site.phones[0]} or{" "}
              {site.emails.primary}.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
