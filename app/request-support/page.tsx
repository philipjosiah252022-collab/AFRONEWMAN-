import RequestForm from "@/components/RequestForm";
import { site } from "@/lib/site-config";

export default function RequestSupportPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">For Nurses &amp; Hospital Staff</span>
        <h1 className="mt-2 font-display text-4xl">Request Funds or Support</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
          If you have identified a mother, child, or family in need, please
          share the details below. Requests are reviewed by our team and
          sent directly to {site.emails.primary} and {site.emails.secondary}.
        </p>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page max-w-2xl">
          <RequestForm />
        </div>
      </section>
    </>
  );
}
