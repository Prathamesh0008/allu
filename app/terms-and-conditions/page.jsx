import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import { NAV_LINKS } from "../../components/navLinks";

export const metadata = {
  title: "Terms & Conditions | Alluvi Biopharma",
  description: "Terms and conditions for use of the Alluvi Biopharma website and services.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <SiteHeader activePath="" />

      <section className="px-4 pt-32 pb-12 sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs tracking-[0.4em] text-emerald-300 uppercase">Legal</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Terms & Conditions</h1>
          <p className="mt-4 text-sm text-slate-300">Effective date: March 13, 2026</p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:px-12 md:pb-24 lg:px-20">
        <article className="glass-card mx-auto max-w-5xl rounded-3xl p-6 sm:p-8">
          <div className="space-y-6 text-sm leading-relaxed text-slate-200">
            <div>
              <h2 className="mb-2 text-xl text-white">1. Website Use</h2>
              <p>
                By accessing this website, you agree to use the content and services only for lawful and authorized
                business purposes.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">2. Product Information</h2>
              <p>
                Product listings, pricing, and availability are subject to change without notice and may vary by
                region and regulatory requirements.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">3. Intellectual Property</h2>
              <p>
                All branding, text, designs, and media on this site are owned by Alluvi Biopharma and may not be
                reproduced without written permission.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl text-white">4. Limitation of Liability</h2>
              <p>
                Alluvi Biopharma is not liable for indirect or consequential losses arising from use of this website
                or reliance on non-contractual content.
              </p>
            </div>
          </div>
        </article>
      </section>

      <Footer links={NAV_LINKS} />
    </main>
  );
}
