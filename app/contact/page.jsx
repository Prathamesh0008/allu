import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import { NAV_LINKS } from "../../components/navLinks";

export const metadata = {
  title: "Contact | Alluvi Biopharma",
  description: "Contact Alluvi Biopharma for partnerships, manufacturing inquiries, and scientific collaboration.",
};

export default function ContactPage() {
  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <SiteHeader activePath="/contact" />

      <section className="px-4 pt-32 pb-14 sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs tracking-[0.4em] text-emerald-300 uppercase">Contact</p>
          <h1 className="max-w-4xl text-4xl font-semibold text-white sm:text-6xl">Connect with our scientific team</h1>
          <p className="mt-5 max-w-3xl text-base text-slate-300 md:text-lg">
            Reach us for R&D partnerships, contract manufacturing, and global supply collaboration.
          </p>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:px-12 md:pb-24 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <article className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-white">Head Office</h2>
            <p className="mt-3 text-slate-300">BioTech Park, Global Pharma District</p>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">Email</p>
                <p className="text-white">innovation@alluvihealthcare.com</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">Phone</p>
                <p className="text-white">+44 20 7123 9090</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">Working Hours</p>
                <p className="text-white">Mon - Fri, 09:00 - 18:00</p>
              </div>
            </div>
          </article>

          <form className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="mb-5 text-2xl font-semibold text-white">Send an Inquiry</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              />
              <input
                type="email"
                placeholder="Work Email"
                className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              />
              <input
                type="text"
                placeholder="Company"
                className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              />
              <textarea
                placeholder="Tell us about your project"
                className="h-32 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              />
              <button
                type="button"
                className="w-full rounded-xl bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-5 py-3 text-sm font-medium text-white"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer links={NAV_LINKS} />
    </main>
  );
}
