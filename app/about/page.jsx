import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import { NAV_LINKS } from "../../components/navLinks";

const highlights = [
  { title: "24+ Years Expertise", text: "Deep scientific and translational research capabilities." },
  { title: "68+ Global Partners", text: "Reliable distribution and strategic healthcare collaboration." },
  { title: "12 Certified Sites", text: "cGMP manufacturing with strict quality systems." },
];

const values = [
  {
    title: "Scientific Rigor",
    text: "Every molecule is built with evidence-led development and validated analytics.",
  },
  {
    title: "Patient-First Quality",
    text: "Precision manufacturing and compliance frameworks designed for safety and trust.",
  },
  {
    title: "Global Impact",
    text: "Scalable operations and regional partnerships that extend therapeutic reach.",
  },
];

export const metadata = {
  title: "About | Alluvi Biopharma",
  description: "Learn about Alluvi Biopharma, our scientific mission, and global pharmaceutical capabilities.",
};

export default function AboutPage() {
  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <SiteHeader activePath="/about" />

      <section className="px-4 pt-32 pb-16 sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs tracking-[0.4em] text-emerald-300 uppercase">About Alluvi</p>
          <h1 className="max-w-4xl text-4xl font-semibold text-white sm:text-6xl">
            Building next-generation therapeutics with precision science.
          </h1>
          <p className="mt-5 max-w-3xl text-base text-slate-300 md:text-lg">
            Alluvi Biopharma combines molecular research, cGMP manufacturing, and global healthcare distribution to
            accelerate therapeutic innovation from discovery to delivery.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="glass-card rounded-2xl p-6">
              <h2 className="mb-3 text-xl font-semibold text-white">{item.title}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:px-12 md:py-16 lg:px-20">
        <div className="glass-card mx-auto max-w-6xl rounded-3xl p-6 sm:p-8 md:p-10">
          <p className="mb-2 text-xs tracking-[0.35em] text-emerald-300 uppercase">Our Mission</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Science That Scales with Integrity</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 md:text-base">
            We design, develop, and manufacture advanced pharmaceutical products using transparent quality systems,
            real-time process intelligence, and globally aligned regulatory practices.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-white/12 bg-black/20 p-5">
                <h3 className="mb-2 text-lg text-white">{value.title}</h3>
                <p className="text-sm text-slate-300">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer links={NAV_LINKS} />
    </main>
  );
}
