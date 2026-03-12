"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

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
    image: "/products/retatrutide-20.jpg",
  },
  {
    id: "retatrutide-40",
    name: "Retatrutide 40mg (R&D Only)",
    price: 195,
    image: "/products/retatrutide-40.jpg",
  },
  {
    id: "glow-70",
    name: "Glow 70mg (R&D Only)",
    price: 75,
    image: "/products/glow-70.jpg",
  },
  {
    id: "tirzepatide-40",
    name: "Tirzepatide 40mg (R&D Only)",
    price: 115,
    image: "/products/tirzepatide-40.jpg",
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

function CapsuleScene() {
  const group = useRef(null);
  const top = useRef(null);
  const bottom = useRef(null);
  const orbs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const open = (Math.sin(t * 0.9) + 1) * 0.5;

    if (group.current) {
      group.current.rotation.y = t * 0.3;
      group.current.rotation.x = Math.sin(t * 0.4) * 0.16;
    }
    if (top.current) top.current.position.y = 0.33 + open * 0.28;
    if (bottom.current) bottom.current.position.y = -0.33 - open * 0.28;

    orbs.current.forEach((orb, i) => {
      if (!orb) return;
      orb.position.x = Math.cos(t * 0.8 + i) * 0.62;
      orb.position.y = Math.sin(t * 1.1 + i) * 0.36;
      orb.position.z = Math.sin(t * 0.6 + i) * 0.45;
    });
  });

  return (
    <group ref={group} scale={1.2}>
      <mesh ref={top}>
        <capsuleGeometry args={[0.22, 0.55, 8, 16]} />
        <meshPhysicalMaterial
          color="#00c2a8"
          emissive="#7cffb2"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.35}
          transmission={0.45}
          thickness={0.5}
        />
      </mesh>
      <mesh ref={bottom}>
        <capsuleGeometry args={[0.22, 0.55, 8, 16]} />
        <meshPhysicalMaterial
          color="#1f7a6d"
          emissive="#ffb84d"
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.25}
          transmission={0.3}
        />
      </mesh>
      {[...Array(12)].map((_, idx) => (
        <Sphere
          key={idx}
          ref={(el) => {
            orbs.current[idx] = el;
          }}
          args={[0.03, 16, 16]}
          position={[Math.random() * 0.8 - 0.4, 0, Math.random() * 0.8 - 0.4]}
        >
          <meshStandardMaterial color={idx % 2 ? "#7cffb2" : "#ffb84d"} emissive="#00c2a8" emissiveIntensity={0.85} />
        </Sphere>
      ))}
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
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".site-root",
            start: "top top",
            end: "bottom bottom",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.to(".syringe-liquid", {
        keyframes: [{ width: "10%" }, { width: "100%" }, { width: "65%" }],
        duration: 5,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(".flow-dot", {
        x: 185,
        y: 10,
        opacity: 0,
        duration: 2.4,
        stagger: 0.18,
        repeat: -1,
        ease: "power2.in",
      });

      gsap.to(".capsule-shell", {
        "--capsule-open": "-45%",
        duration: 1.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(".mouse-dot", {
        y: 12,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "sine.inOut",
      });

      gsap.to(".apple-track-fill", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".apple-scroll-content",
          scroller: ".apple-scroll",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.to(".apple-title", {
        y: -20,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".apple-scroll-content",
          scroller: ".apple-scroll",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.utils.toArray(".apple-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.55, y: 22, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              scroller: ".apple-scroll",
              start: "top 75%",
              end: "top 25%",
              scrub: true,
            },
          }
        );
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
      cancelAnimationFrame(rafId);
      lenis.destroy();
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
      <header className="fixed top-3 left-1/2 z-50 w-[94%] max-w-6xl -translate-x-1/2 h-[20%]">
        <nav className="flex items-center justify-between rounded-full border border-emerald-300/20 bg-[#0f1822]/90 px-6 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <a
            href="#"
            className="bg-gradient-to-r from-[#7cffb2] via-[#00c2a8] to-[#ffb84d] bg-clip-text text-3xl font-extrabold tracking-tight text-transparent md:text-4xl"
          >
            ALLUVI
          </a>
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-base font-medium text-emerald-100/75 transition hover:text-emerald-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative flex min-h-screen items-center border-b border-white/10 px-6 pt-36 pb-20 md:px-12 lg:px-20"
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

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <p className="mb-4 text-xs tracking-[0.52em] text-emerald-300 uppercase">Biotechnology Excellence</p>
            <h1 className="mb-6 text-5xl font-semibold leading-none text-white sm:text-6xl lg:text-7xl">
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
                className="glow-border rounded-full bg-gradient-to-r from-[#008f7d] via-[#00c2a8] to-[#ffb84d] px-7 py-3 text-sm font-medium text-white"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore Innovations
              </motion.button>
              <button className="rounded-full border border-white/25 bg-white/5 px-7 py-3 text-sm text-slate-200 transition hover:border-emerald-300">
                View Manufacturing
              </button>
            </div>

            <div className="glass-card relative flex w-fit items-center gap-4 rounded-2xl p-4">
              <div className="capsule-shell" />
              <div className="relative">
                <div className="syringe-track">
                  <div className="syringe-liquid" />
                </div>
                {[...Array(7)].map((_, i) => (
                  <span key={i} className="flow-dot absolute top-2 left-1 h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_15px_#00c2a8]" />
                ))}
              </div>
            </div>
          </div>

          <div className="reveal relative h-[420px] overflow-hidden rounded-3xl border border-white/15 bg-black/20">
            <Canvas camera={{ position: [0, 0, 3.2], fov: 52 }}>
              <ambientLight intensity={0.35} />
              <pointLight position={[2, 3, 2]} intensity={2} color="#7cffb2" />
              <pointLight position={[-2, -1, 2]} intensity={1.2} color="#ffb84d" />
              <Float speed={2} rotationIntensity={0.7} floatIntensity={0.8}>
                <CapsuleScene />
              </Float>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.75} />
            </Canvas>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.32em] text-slate-300 uppercase">Scroll</span>
            <div className="relative h-10 w-6 rounded-full border border-white/35">
              <span className="mouse-dot absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_12px_#00c2a8]" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="Store"
          title="Featured Research Products"
          description="Direct product ordering experience for your highlighted R&D catalog."
        />
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {storeProducts.map((item) => (
              <article key={item.id} className="glass-card overflow-hidden rounded-3xl">
                <div
                  className="flex h-52 items-end bg-slate-900 bg-cover bg-center p-4"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(6,10,18,0.1), rgba(6,10,18,0.68)), url('${item.image}')`,
                  }}
                >
                  <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] tracking-[0.2em] text-emerald-200 uppercase">
                    R&D
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="mb-2 text-2xl text-white">{item.name}</h3>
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section ref={appleShowcaseRef} className="apple-showcase px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:h-[78vh] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-card lg:sticky lg:top-20 lg:h-[78vh] rounded-3xl p-7">
              <p className="mb-4 text-xs tracking-[0.38em] text-emerald-300 uppercase">Apple-Style Scroll Showcase</p>
              <h3 className="apple-title text-3xl leading-tight font-semibold text-white md:text-4xl">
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
            <div
              className="apple-scroll apple-scrollbar lg:h-[78vh] lg:overflow-y-auto lg:pr-2"
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
            >
              <div className="apple-scroll-content space-y-6">
                {[
                  "Nano-level particle uniformity for consistent therapeutic release.",
                  "Aseptic robotic filling with predictive contamination safeguards.",
                  "High-stability packaging architecture for long-haul global distribution.",
                  "Clinical-grade traceability from molecule to patient-ready product.",
                ].map((text, index) => (
                  <article key={text} className="glass-card apple-card min-h-[220px] rounded-3xl p-8">
                    <p className="mb-3 text-sm tracking-[0.24em] text-emerald-300 uppercase">Step 0{index + 1}</p>
                    <p className="text-xl leading-relaxed text-white">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="Global Distribution"
          title="Worldwide Healthcare Reach"
          description="Intelligent supply-chain orchestration with regional warehousing and validated cold-chain pathways."
        />
        <div className="reveal glass-card mx-auto max-w-7xl rounded-3xl p-8">
          <div className="relative h-[360px] rounded-2xl border border-white/10 bg-black/25">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(0,194,168,0.22),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(255,184,77,0.18),transparent_28%)]" />
            {[
              { top: "26%", left: "22%" },
              { top: "32%", left: "46%" },
              { top: "38%", left: "67%" },
              { top: "58%", left: "78%" },
              { top: "64%", left: "36%" },
            ].map((dot, i) => (
              <span
                key={i}
                className="absolute h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_20px_#00c2a8]"
                style={{ top: dot.top, left: dot.left }}
              />
            ))}
            <svg className="absolute inset-0 h-full w-full opacity-65">
              <path d="M130 100 C 280 80, 460 130, 620 110" stroke="#00c2a8" strokeWidth="2" fill="none" />
              <path d="M130 100 C 240 160, 420 220, 740 230" stroke="#7cffb2" strokeWidth="2" fill="none" />
              <path d="M300 240 C 390 210, 520 170, 620 110" stroke="#ffb84d" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 py-24 md:px-12 lg:px-20">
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

      <section className="px-6 pt-24 pb-30 md:px-12 lg:px-20">
        <SectionHeading
          eyebrow="Contact"
          title="Connect With Our Scientific Team"
          description="Partner with Alluvi for R&D collaboration, contract manufacturing, and global healthcare supply."
        />
        <div className="reveal glass-card mx-auto grid max-w-5xl gap-6 rounded-3xl p-8 md:grid-cols-2">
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
