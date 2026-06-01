import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Gauge, Wrench, Globe2, ShieldCheck, ArrowRight,
  Award, Users, CheckCircle2,
} from "lucide-react";
import heroRefinery from "@/assets/hero-refinery.jpg";
import upstreamImg from "@/assets/industry-upstream.jpg";
import midstreamImg from "@/assets/industry-midstream.jpg";
import downstreamImg from "@/assets/industry-downstream.jpg";
import aboutImg from "@/assets/about-engineering.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Solids & Models Engineering Pvt.LTD" },
      { name: "description", content: "API 6D valves, compressor services, strategic sourcing & QA/QC inspection for upstream, midstream and downstream operators." },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Gauge, title: "API 6D Valve Solutions", desc: "Engineered ball, gate, check and plug valves certified to API 6D for critical pipeline service." },
  { icon: Wrench, title: "Compressor Services", desc: "Overhaul, retrofit and field maintenance for centrifugal and reciprocating compressor packages." },
  { icon: Globe2, title: "Strategic Sourcing", desc: "A vetted global vendor network delivering OEM parts and engineered equipment on schedule." },
  { icon: ShieldCheck, title: "Inspection & QA/QC", desc: "Third-party inspection, NDE, FAT/SAT and full documentation control to international standards." },
];

const industries = [
  { img: upstreamImg, title: "Upstream", desc: "Wellheads, drilling support, production manifolds and offshore platform integrity." },
  { img: midstreamImg, title: "Midstream", desc: "Pipeline valves, compressor stations, metering skids and pigging operations." },
  { img: downstreamImg, title: "Downstream", desc: "Refining, petrochemical and LNG facility critical equipment & shutdown support." },
];

// Slider images array
const sliderImages = [
  { img: heroRefinery, alt: "Industrial oil refinery with processing towers and steam" },
  { img: upstreamImg, alt: "Upstream oil drilling operation and wellhead equipment" },
  { img: midstreamImg, alt: "Midstream pipeline network and storage facilities" },
  { img: downstreamImg, alt: "Downstream petrochemical refining complex" },
];

function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance slides every 3 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(true);
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div 
      className="relative w-full h-[420px] rounded-md overflow-hidden border border-border shadow-[var(--shadow-elevated)] bg-slate-900"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={sliderImages[currentIndex].img}
            alt={sliderImages[currentIndex].alt}
            className="w-full h-full object-cover"
            width={1280}
            height={840}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group focus:outline-none"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`
                h-2 rounded-full transition-all duration-300 ease-out
                ${currentIndex === index 
                  ? 'w-8 bg-primary' 
                  : 'w-2 bg-white/50 hover:bg-white/80 group-hover:scale-110'
                }
              `}
            />
          </button>
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-xs text-white/80 font-mono">
        {currentIndex + 1} / {sliderImages.length}
      </div>
    </div>
  );
}

function Home() {
  return (
    <div>
      {/* HERO — split: copy left, slider right */}
      <section className="relative border-b border-border bg-secondary/40 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-6">
              <span className="h-px w-8 bg-primary" /> Oil &amp; Gas Engineering
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-semibold leading-[1.05] text-foreground tracking-tight">
              Engineering <br /> Excellence for<br />
              <span className="text-primary">the Oil & Gas Industry.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              We deliver API 6D valve solutions, compressor support, strategic sourcing, and third-party inspection services for global Oil & Gas operations — ensuring compliance, reliability, and technical excellence at every stage
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Request a quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-sm border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors">
                Explore services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <HeroSlider />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <Section eyebrow="Core services" title="Engineered for critical operations" desc="Full-spectrum support from upstream wellheads to downstream refineries.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} 
              transition={{ delay: i * 0.06 }}
              className="group rounded-md border border-border bg-card p-7 hover:border-primary/40 hover:shadow-[var(--shadow-elevated)] transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 mb-5">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <Link to="/services" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ABOUT */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-14 lg:grid-cols-2 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="relative"
            >
              <img 
                src={aboutImg} 
                alt="API 6D valve detail" 
                className="rounded-md border border-border w-full shadow-[var(--shadow-elevated)]" 
                loading="lazy" 
                width={1280} 
                height={1024} 
              />
            </motion.div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="accent-bar" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">About SME</span>
              </div>
              <h2 className="font-heading text-3xl md:text-5xl font-semibold leading-tight text-foreground">Built on engineering discipline</h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Solids & Models Engineering Pvt. Ltd. delivers reliable engineering solutions for the Oil & Gas industry, specializing in API 6D valves, compressor systems, strategic sourcing, and third-party inspections. We support clients with quality-driven, compliant, and efficient engineering services from sourcing to final delivery.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "Mission", text: "To provide dependable, compliant, and cost-effective engineering solutions that meet global Oil & Gas industry standards." },
                  { label: "Vision", text: "To be a trusted partner in engineering services, recognized for quality, integrity, and technical excellence." },
                ].map(v => (
                  <div key={v.label} className="rounded-md border border-border bg-card p-6 h-full flex flex-col justify-between">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold mb-2">{v.label}</div>
                    <div className="text-sm leading-7 text-foreground whitespace-pre-line flex-1">
                      {v.text}
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                Read our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <Section eyebrow="Industries served" title="From reservoir to refinery">
        <div className="grid gap-6 md:grid-cols-3">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} 
              transition={{ delay: i * 0.08 }}
              className="group rounded-md overflow-hidden border border-border bg-card hover:shadow-[var(--shadow-elevated)] transition-all"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={ind.img} 
                  alt={ind.title} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  loading="lazy" 
                  width={1024} 
                  height={768} 
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">0{i + 1} / Sector</div>
                <h3 className="text-xl font-semibold text-foreground">{ind.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* WHY CHOOSE */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="accent-bar" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Why choose SME</span>
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold leading-tight text-foreground">Engineering you can specify with confidence</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, t: "Oil & Gas Expertise", d: "Strong domain expertise in Oil & Gas engineering solutions." },
              { icon: ShieldCheck, t: "API Standards", d: "Focused on API standards, compliance, and quality assurance." },
              { icon: Globe2, t: "Global Sourcing", d: "Reliable global sourcing network with trusted vendor support." },
              { icon: CheckCircle2, t: "Quality Inspection", d: "Independent inspection and QA/QC for dependable delivery." },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} 
                transition={{ delay: i * 0.06 }}
                className="rounded-md border border-border bg-card p-6 hover:border-primary/40 transition-colors"
              >
                <f.icon className="h-6 w-6 text-primary mb-4" />
                <div className="font-semibold text-foreground">{f.t}</div>
                <div className="mt-1.5 text-sm text-muted-foreground">{f.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}

function Section({ eyebrow, title, desc, children }: { eyebrow: string; title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="accent-bar" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-semibold leading-tight text-foreground">{title}</h2>
        {desc && <p className="mt-4 text-muted-foreground text-lg">{desc}</p>}
      </div>
      {children}
    </section>
  );
}