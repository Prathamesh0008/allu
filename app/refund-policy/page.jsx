import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import { NAV_LINKS } from "../../components/navLinks";

export const metadata = {
  title: "Refund Policy | Alluvi Biopharma",
  description: "Refund policy for Alluvi Biopharma purchases and orders.",
};

export default function RefundPolicyPage() {
  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <SiteHeader activePath="" />

      <section className="px-4 pt-32 pb-12 sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs tracking-[0.4em] text-emerald-300 uppercase">Policy</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Refund Policy</h1>
          <p className="mt-4 text-sm text-slate-300">Effective date: March 13, 2026</p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:px-12 md:pb-24 lg:px-20">
        <article className="glass-card mx-auto max-w-5xl rounded-3xl p-6 sm:p-8">
          <div className="space-y-6 text-sm leading-relaxed text-slate-200">
            <div>
              <h2 className="mb-2 text-xl text-white">1. Eligibility</h2>
              <p>
                Refund requests are accepted for damaged shipments, incorrect items, or verified quality issues
                reported within 7 days of delivery.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">2. Non-Refundable Cases</h2>
              <p>
                Opened, used, or improperly stored products are not eligible for refund unless a documented product
                defect is confirmed.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">3. Request Process</h2>
              <p>
                Contact us at <span className="text-emerald-200">innovation@alluvihealthcare.com</span> with your
                order details, issue description, and supporting photos to initiate review.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">4. Resolution Timeline</h2>
              <p>
                Approved refunds are processed to the original payment method within 7-10 business days after final
                verification.
              </p>
            </div>
          </div>
        </article>
      </section>

      <Footer links={NAV_LINKS} />
    </main>
  );
}
