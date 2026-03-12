"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GlobalDistributionMap = dynamic(() => import("./components/GlobalDistributionMap"), {
  ssr: false,
});

const stats = [
  { label: "Years of Scientific Expertise", value: 24, suffix: "+" },
  { label: "Global Distribution Partners", value: 68, suffix: "+" },
  { label: "Certified Manufacturing Sites", value: 12, suffix: "" },
  { label: "Therapeutic Programs", value: 130, suffix: "+" },
];

const products = [
  {
    title: "Injections",
    detail:
      "Sterile injectable therapies designed for rapid onset, precise dosing, and validated cold-chain performance.",
  },
  {
    title: "Biologics",
    detail:
      "Complex biologic formulations manufactured under advanced aseptic controls and real-time quality monitoring.",
  },
  {
    title: "Peptides",
    detail:
      "High-purity peptide synthesis, scale-up optimization, and therapeutic custom development pipelines.",
  },
];

const storeProducts = [
  {
    id: "retatrutide-20",
    name: "Retatrutide 20mg (R&D Only)",
    price: 125,
    image: "/products/retatrutide-20.svg",
  },
  {
    id: "retatrutide-40",
    name: "Retatrutide 40mg (R&D Only)",
    price: 195,
    image: "/products/retatrutide-40.svg",
  },
  {
    id: "glow-70",
    name: "Glow 70mg (R&D Only)",
    price: 75,
    image: "/products/glow-70.svg",
  },
  {
    id: "tirzepatide-40",
    name: "Tirzepatide 40mg (R&D Only)",
    price: 115,
    image: "/products/tirzepatide-40.svg",
  },
];

const timeline = [
  { year: "2012", text: "Foundation and first molecular discovery platform launch." },
  { year: "2016", text: "Expanded GMP manufacturing and biologics development lines." },
  { year: "2020", text: "Global distribution network across strategic healthcare regions." },
  { year: "2024", text: "AI-assisted formulation intelligence for accelerated R&D." },
];

const news = [
  {
    title: "Next-Generation Oncology Formulation Breakthrough",
    date: "March 03, 2026",
  },
  {
    title: "Alluvi Clinical Data Presented at International Biotech Summit",
    date: "February 18, 2026",
  },
  {
    title: "New Peptide Manufacturing Suite Achieves Full Validation",
    date: "January 22, 2026",
  },
];

const navLinks = [
  { label: "About Us", href: "#about" },
  { label: "Shop", href: "#shop" },
  { label: "Refund Policy", href: "#refund" },
  { label: "Shipping Policy", href: "#shipping" },
];

function SyringeScene() {
  const group = useRef(null);
  const plunger = useRef(null);
  const liquid = useRef(null);
  const orbs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pulse = (Math.sin(t * 1.2) + 1) * 0.5;

    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.4) * 0.15;
      group.current.rotation.x = Math.sin(t * 0.25) * 0.05;
      group.current.rotation.z = Math.PI / 2 + Math.sin(t * 0.35) * 0.03;
    }
    if (plunger.current) plunger.current.position.y = 0.7 - pulse * 0.18;
    if (liquid.current) liquid.current.scale.y = 0.8 + pulse * 0.35;

    orbs.current.forEach((orb, i) => {
      if (!orb) return;
      orb.position.x = Math.cos(t * 0.9 + i * 0.7) * 0.8;
      orb.position.y = Math.sin(t * 1.2 + i * 0.5) * 0.38;
      orb.position.z = Math.sin(t * 0.8 + i * 0.4) * 0.45;
    });
  });

  return (
    <group ref={group} scale={1.25}>
      <mesh>
        <cylinderGeometry args={[0.18, 0.18, 1.8, 24]} />
        <meshPhysicalMaterial
          color="#a8e8d2"
          emissive="#7cffb2"
          emissiveIntensity={0.15}
          roughness={0.12}
          metalness={0.2}
          transmission={0.82}
          thickness={0.9}
        />
      </mesh>

      <mesh ref={liquid} position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 1.2, 24]} />
        <meshStandardMaterial color="#00c2a8" emissive="#00c2a8" emissiveIntensity={0.45} />
      </mesh>

      <mesh ref={plunger} position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 20]} />
        <meshPhysicalMaterial
          color="#dce7ff"
          roughness={0.25}
          metalness={0.35}
        />
      </mesh>

      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[0.45, 0.08, 0.2]} />
        <meshStandardMaterial color="#cdd9ef" metalness={0.35} roughness={0.3} />
      </mesh>

      <mesh position={[0, -1.03, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.24, 16]} />
        <meshStandardMaterial color="#e6edf8" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, -1.28, 0]}>
        <coneGeometry args={[0.015, 0.35, 14]} />
        <meshStandardMaterial color="#f3f7ff" metalness={0.9} roughness={0.15} />
      </mesh>

      <mesh position={[0, -0.96, 0]}>
        <torusGeometry args={[0.2, 0.018, 12, 36]} />
        <meshStandardMaterial color="#ffb84d" emissive="#ffb84d" emissiveIntensity={0.35} />
      </mesh>

      {[...Array(16)].map((_, idx) => (
        <Sphere
          key={idx}
          ref={(el) => {
            orbs.current[idx] = el;
          }}
          args={[0.025, 14, 14]}
          position={[Math.random() * 1.2 - 0.6, Math.random() * 0.8 - 0.4, Math.random() * 0.7 - 0.35]}
        >
          <meshStandardMaterial color={idx % 2 ? "#7cffb2" : "#00c2a8"} emissive="#00c2a8" emissiveIntensity={0.7} />
        </Sphere>
      ))}

      <mesh position={[0.32, -0.1, 0]}>
        <boxGeometry args={[0.08, 1.2, 0.08]} />
        <meshStandardMaterial color="#b8c9e6" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-0.32, -0.1, 0]}>
        <boxGeometry args={[0.08, 1.2, 0.08]} />
        <meshStandardMaterial color="#b8c9e6" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <boxGeometry args={[0.52, 0.08, 0.12]} />
        <meshStandardMaterial color="#c7d3eb" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs tracking-[0.45em] text-emerald-300 uppercase">{eyebrow}</p>
      <h2 className="mb-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="text-sm text-slate-300 md:text-base">{description}</p>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const appleShowcaseRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const particles = useMemo(
    () =>
      [...Array(24)].map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 5,
      })),
    []
  );
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((element, index) => {
        gsap.fromTo(
          element,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: index * 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.to(".mouse-dot", {
        y: 12,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "sine.inOut",
      });

      document.querySelectorAll(".stat-value").forEach((el) => {
        const target = Number(el.getAttribute("data-target"));
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
          onUpdate: () => {
            el.textContent = Math.floor(counter.value).toString();
          },
        });
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  };

  return (
    <motion.main
      className="site-root bg-grid relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <header className="fixed top-3 left-1/2 z-50 w-[94%] max-w-6xl -translate-x-1/2">
        <nav className="flex h-[50px] items-center justify-between rounded-full border border-emerald-300/20 bg-[#0f1822]/90 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
          <a
            href="#"
            className="bg-gradient-to-r from-[#7cffb2] via-[#00c2a8] to-[#ffb84d] bg-clip-text text-xl font-extrabold tracking-tight text-transparent md:text-2xl"
          >
            ALLUVI
          </a>
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-emerald-100/75 transition hover:text-emerald-200"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="rounded-md border border-emerald-300/30 px-3 py-1 text-xs text-emerald-100 md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </nav>
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-emerald-300/20 bg-[#0f1822]/95 p-3 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm text-emerald-100/80 hover:bg-white/5 hover:text-emerald-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative flex min-h-screen items-center border-b border-white/10 px-4 pt-28 pb-16 sm:px-6 md:px-12 md:pt-36 md:pb-20 lg:px-20"
      >
        <div className="hero-noise" />
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        <div
          className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-[110px]"
          style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
        />
        <div
          className="absolute right-0 -bottom-24 h-72 w-72 rounded-full bg-amber-300/20 blur-[100px]"
          style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="reveal">
            <p className="mb-4 text-xs tracking-[0.52em] text-emerald-300 uppercase">Biotechnology Excellence</p>
            <h1 className="mb-6 text-4xl font-semibold leading-none text-white sm:text-6xl lg:text-7xl">
              Advanced
              <br />
              Pharmaceutical
              <br />
              Innovation
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              Alluvi Biopharma accelerates next-generation therapeutics through deep molecular research, precision
              manufacturing, and globally compliant healthcare distribution.
            </p>

            <div className="mb-8 flex flex-wrap gap-4">
              <motion.button
                className="glow-border w-full rounded-full bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-7 py-3 text-sm font-medium text-white sm:w-auto"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore Innovations
              </motion.button>
              <button className="w-full rounded-full border border-white/25 bg-white/5 px-7 py-3 text-sm text-slate-200 transition hover:border-emerald-300 sm:w-auto">
                View Manufacturing
              </button>
            </div>

          </div>

          <div className="reveal relative h-[300px] overflow-hidden rounded-3xl border border-white/15 bg-black/20 sm:h-[360px] lg:h-[420px]">
            <Canvas camera={{ position: [0, 0, 3.2], fov: 52 }}>
              <ambientLight intensity={0.35} />
              <pointLight position={[2, 3, 2]} intensity={2} color="#7cffb2" />
              <pointLight position={[-2, -1, 2]} intensity={1.2} color="#ffb84d" />
              <Float speed={2} rotationIntensity={0.7} floatIntensity={0.8}>
                <SyringeScene />
              </Float>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.75} />
            </Canvas>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.32em] text-slate-300 uppercase">Scroll</span>
            <div className="relative h-10 w-6 rounded-full border border-white/35">
              <span className="mouse-dot absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_12px_#00c2a8]" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Company"
          title="About Alluvi Biopharma"
          description="A premium pharmaceutical organization combining rigorous science, translational research, and manufacturing excellence."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="glass-card rounded-2xl p-6">
              <p className="mb-3 text-4xl font-semibold text-white">
                <span className="stat-value" data-target={item.value}>
                  0
                </span>
                {item.suffix}
              </p>
              <p className="text-sm text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="refund" className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Research & Development"
          title="Discovery to Clinical Impact"
          description="Integrated research systems for small molecules, biologics, and peptide therapeutics with accelerated validation cycles."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {["Genomic Intelligence", "Molecular Simulation", "Clinical Translation"].map((item, i) => (
            <article key={item} className="glass-card group rounded-2xl p-6 transition hover:-translate-y-1">
              <div className="mb-5 h-11 w-11 rounded-full bg-gradient-to-br from-[#008f7d] to-[#7cffb2] shadow-[0_0_25px_rgba(0,194,168,0.6)]" />
              <h3 className="mb-2 text-xl text-white">{item}</h3>
              <p className="text-sm text-slate-300">
                {i === 0 &&
                  "AI-powered screening pipelines identify novel targets and optimize high-confidence lead compounds."}
                {i === 1 &&
                  "Simulation-driven formulation design enhances bioavailability, stability, and release precision."}
                {i === 2 &&
                  "End-to-end translational workflows reduce time from bench validation to clinical readiness."}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="refund" className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Manufacturing"
          title="Pharmaceutical Manufacturing"
          description="Global-grade cGMP facilities designed for precision, traceability, and high-throughput quality control."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="glass-card rounded-2xl p-7">
            <h3 className="mb-3 text-xl text-white">Sterile & Oral Production Lines</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Automated sterile filling, oral solid dosage suites, and advanced lyophilization capabilities with real-time process
              analytics and digital batch records.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-7">
            <h3 className="mb-3 text-xl text-white">Quality by Design</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              PAT-enabled process control and multistage release testing maintain potency, purity, and compliance across every lot.
            </p>
          </div>
        </div>
      </section>

      <section id="shipping" className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Portfolio"
          title="Product Categories"
          description="Diverse therapeutic modalities built with pharma-grade reproducibility and scale."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="glass-card rounded-2xl p-6 transition hover:border-emerald-300/45">
              <h3 className="mb-4 text-2xl text-white">{product.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{product.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="shop" className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Store"
          title="Featured Research Products"
          description="Direct product ordering experience for your highlighted R&D catalog."
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {storeProducts.map((item) => (
              <article key={item.id} className="glass-card overflow-hidden rounded-3xl">
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] tracking-[0.2em] text-emerald-200 uppercase">
                    R&D
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="mb-2 text-xl text-white sm:text-2xl">{item.name}</h3>
                  <p className="mb-4 text-xl font-medium text-emerald-200">£{item.price.toFixed(2)}</p>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="w-full rounded-xl bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-4 py-3 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Add To Cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="glass-card h-fit rounded-3xl p-6 lg:sticky lg:top-20">
            <p className="mb-4 text-xs tracking-[0.35em] text-emerald-300 uppercase">Order Summary</p>
            {cart.length === 0 ? (
              <p className="text-sm text-slate-300">Your cart is empty. Add products to start checkout.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/12 bg-black/25 p-4">
                    <p className="mb-2 text-sm text-white">{item.name}</p>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-emerald-200">£{(item.price * item.quantity).toFixed(2)}</p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-7 w-7 rounded-md border border-white/20 text-white"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-7 w-7 rounded-md border border-white/20 text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="mt-2 border-t border-white/15 pt-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-slate-300">Total</p>
                    <p className="text-xl font-semibold text-white">£{cartTotal.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                  >
                    Proceed to Checkout
                  </button>
                  <p className="mt-3 text-xs text-slate-400">
                    Upload real product photos to `public/products/` using the filenames used above.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Scientific Technology"
          title="Interactive Innovation Timeline"
          description="Milestones in scientific growth, digital transformation, and therapeutic expansion."
        />
        <div className="reveal mx-auto max-w-5xl">
          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.year} className="glass-card group rounded-2xl p-5 transition hover:border-amber-300/50">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-emerald-200">
                    {item.year}
                  </span>
                  <p className="text-sm text-slate-200 md:text-base">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={appleShowcaseRef} className="apple-showcase px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:h-[78vh] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-card rounded-3xl p-5 sm:p-7 lg:sticky lg:top-20 lg:h-[78vh]">
              <p className="mb-4 text-xs tracking-[0.38em] text-emerald-300 uppercase">Apple-Style Scroll Showcase</p>
              <h3 className="apple-title text-2xl leading-tight font-semibold text-white sm:text-3xl md:text-4xl">
                Precision Drug Delivery.
                <br />
                Engineered Like a Flagship Product.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                As you scroll, formulation architecture, sterile controls, and molecular protection layers are revealed in sequence.
              </p>
              <div className="mt-6 h-40 rounded-2xl border border-white/12 bg-black/30 p-4">
                <div className="h-full w-[3px] rounded-full bg-white/10">
                  <div className="apple-track-fill h-0 w-full rounded-full bg-gradient-to-b from-[#7cffb2] to-[#ffb84d]" />
                </div>
              </div>
            </div>
            <div className="apple-scroll apple-scrollbar lg:h-[78vh] lg:overflow-y-auto lg:pr-2">
              <div className="apple-scroll-content space-y-6">
                {[
                  "Nano-level particle uniformity for consistent therapeutic release.",
                  "Aseptic robotic filling with predictive contamination safeguards.",
                  "High-stability packaging architecture for long-haul global distribution.",
                  "Clinical-grade traceability from molecule to patient-ready product.",
                ].map((text, index) => (
                  <article key={text} className="glass-card apple-card min-h-[180px] rounded-3xl p-5 sm:min-h-[220px] sm:p-8">
                    <p className="mb-3 text-sm tracking-[0.24em] text-emerald-300 uppercase">Step 0{index + 1}</p>
                    <p className="text-lg leading-relaxed text-white sm:text-xl">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Global Distribution"
          title="Worldwide Healthcare Reach"
          description="Intelligent supply-chain orchestration with regional warehousing and validated cold-chain pathways."
        />
        <div className="reveal glass-card mx-auto max-w-7xl rounded-3xl p-5 sm:p-8">
          <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black/25 sm:h-[360px] lg:h-[420px]">
            <GlobalDistributionMap />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Compliance"
          title="Certifications and Regulatory Strength"
          description="High-assurance quality systems aligned with globally recognized standards."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["WHO-GMP", "US FDA Aligned", "EU GMP", "ISO 13485"].map((cert) => (
            <div key={cert} className="glass-card rounded-2xl p-6 text-center">
              <p className="text-lg font-medium text-white">{cert}</p>
              <p className="mt-2 text-xs tracking-[0.3em] text-slate-400 uppercase">Certified</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:px-12 md:py-24 lg:px-20">
        <SectionHeading
          eyebrow="Insights"
          title="News and Research Highlights"
          description="Latest developments from our scientific teams, clinical collaborators, and technology programs."
        />
        <div className="reveal mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {news.map((item) => (
            <article key={item.title} className="glass-card rounded-2xl p-6 transition hover:-translate-y-1">
              <p className="mb-4 text-xs tracking-[0.24em] text-emerald-300 uppercase">{item.date}</p>
              <h3 className="text-xl text-white">{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="shipping" className="px-4 pt-16 pb-24 sm:px-6 md:px-12 md:pt-24 lg:px-20">
        <SectionHeading
          eyebrow="Contact"
          title="Connect With Our Scientific Team"
          description="Partner with Alluvi for R&D collaboration, contract manufacturing, and global healthcare supply."
        />
        <div className="reveal glass-card mx-auto grid max-w-5xl gap-6 rounded-3xl p-5 sm:p-8 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm text-slate-300">Email</p>
            <p className="mb-5 text-lg text-white">innovation@alluvihealthcare.com</p>
            <p className="mb-2 text-sm text-slate-300">Headquarters</p>
            <p className="text-lg text-white">BioTech Park, Global Pharma District</p>
          </div>
          <form className="space-y-3">
            <input
              className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              placeholder="Name"
              type="text"
            />
            <input
              className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              placeholder="Work Email"
              type="email"
            />
            <textarea
              className="h-28 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-emerald-300"
              placeholder="Tell us about your project"
            />
            <button
              type="button"
              className="w-full rounded-xl bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-5 py-3 text-sm font-medium text-white"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Alluvi Biopharma",
            description: "Advanced pharmaceutical innovation and biotechnology research.",
            url: "https://alluvihealthcare.io",
            areaServed: "Global",
          }),
        }}
      />
    </motion.main>
  );
}



