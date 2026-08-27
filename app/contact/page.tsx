import { MapPin, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site-config";

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest px-6 py-16 text-center text-white">
        <span className="section-label text-gold/90">Get In Touch</span>
        <h1 className="mt-2 font-display text-4xl">Contact Us</h1>
      </section>

      <section className="bg-cream px-6 py-16">
        <div className="container-page grid gap-6 sm:grid-cols-3">
          <div className="rounded-sm border border-forest/10 bg-white p-6 text-center">
            <MapPin className="mx-auto mb-2 text-gold" size={22} />
            <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
              Location
            </h3>
            <p className="mt-2 text-sm text-stone">{site.address}</p>
          </div>
          <div className="rounded-sm border border-forest/10 bg-white p-6 text-center">
            <Phone className="mx-auto mb-2 text-gold" size={22} />
            <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
              Phone
            </h3>
            <p className="mt-2 text-sm text-stone">
              {site.phones[0]}
              <br />
              {site.phones[1]}
            </p>
          </div>
          <div className="rounded-sm border border-forest/10 bg-white p-6 text-center">
            <Mail className="mx-auto mb-2 text-gold" size={22} />
            <h3 className="text-sm font-bold uppercase tracking-wide text-forest">
              Email
            </h3>
            <p className="mt-2 break-all text-sm text-stone">
              {site.emails.primary}
              <br />
              {site.emails.secondary}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
