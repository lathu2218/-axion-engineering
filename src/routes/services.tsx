import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Wrench, Globe2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";


export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Solids & Models Engineering Pvt.LTD" },
      { name: "description", content: "API 6D valve solutions, compressor services, strategic sourcing and QA/QC inspection." },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Gauge, title: "API 6D Valve Solutions",
    overview: "Pipeline ball, gate, check and plug valves engineered for high-pressure hydrocarbon service.",
    process: ["Application review", "Material selection", "Witness FAT", "Logistics & site support"],
    deliverables: ["Datasheets & GA drawings", "MTRs & NDE reports", "Pressure test certificates", "API 6D monogram traceability"],
    standards: ["API 6D", "API 598", "ASME B16.34", "NACE MR0175"],
  },
  {
    icon: Wrench, title: "Compressor Services",
    overview: "Lifecycle services for centrifugal and reciprocating compressor packages, in-shop and on-site.",
    process: ["Site assessment", "Scope definition", "Overhaul / retrofit", "Performance verification"],
    deliverables: ["Inspection reports", "Engineered upgrades", "Spare parts kits", "Field commissioning"],
    standards: ["API 617", "API 618", "API 619", "ISO 10440"],
  },
  {
    icon: Globe2, title: "Strategic Sourcing",
    overview: "A vetted, global vendor network for OEM parts and engineered equipment with end-to-end logistics.",
    process: ["RFQ engineering", "Vendor qualification", "Expediting", "Consolidated delivery"],
    deliverables: ["Compliance matrix", "Inspection release notes", "Trade documentation", "Door-to-site logistics"],
    standards: ["ISO 9001", "ISO 28000", "Local content compliance"],
  },
  {
    icon: ShieldCheck, title: "Inspection & QA/QC",
    overview: "Independent third-party inspection, NDE and documentation control through fabrication and FAT.",
    process: ["ITP development", "In-process inspection", "FAT & SAT witness", "Final dossier handover"],
    deliverables: ["NDE reports (RT, UT, MT, PT)", "Dimensional records", "Heat treatment charts", "Manufacturing data record"],
    standards: ["API Q1", "ASME Section V", "ISO 17020", "EN 10204 3.1/3.2"],
  },
];

function Services() {
  return (
    <div>
      <PageHero eyebrow="Services" title="Specialist Engineering for Critical Equipment" desc="Four practice areas, one engineering standard." />
      <div className="mx-auto max-w-7xl px-6 pb-24 space-y-12">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-8 md:p-10"
          >
            <div className="grid lg:grid-cols-3 gap-10">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 mb-5">
                  <s.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="font-display text-xs uppercase tracking-[0.3em] text-primary mb-2">0{i + 1} / Practice</div>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">{s.title}</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">{s.overview}</p>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
                <Block title="Process">
                  {s.process.map((p, idx) => (
                    <li key={p} className="flex gap-3 items-start text-sm">
                      <span className="font-display text-xs text-primary shrink-0 mt-0.5">0{idx + 1}</span>
                      <span className="text-muted-foreground">{p}</span>
                    </li>
                  ))}
                </Block>
                <Block title="Deliverables">
                  {s.deliverables.map(d => (
                    <li key={d} className="flex gap-2 items-start text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {d}
                    </li>
                  ))}
                </Block>
                <div className="sm:col-span-2 rounded-lg border border-border/60 bg-background/40 p-5">
                  <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Standards Followed</div>
                  <div className="flex flex-wrap gap-2">
                    {s.standards.map(st => (
                      <span key={st} className="px-3 py-1.5 rounded-full border border-border bg-card/60 text-xs font-mono text-foreground">{st}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-5">
      <div className="text-xs uppercase tracking-[0.25em] text-accent mb-4">{title}</div>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

export function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <section className="relative py-20 md:py-28 border-b border-border bg-secondary/40 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="accent-bar" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
        </div>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold max-w-3xl leading-[1.05] tracking-tight text-foreground">{title}</h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl">{desc}</p>
      </div>
    </section>
  );
}
