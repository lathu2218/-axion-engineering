import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./services";
import { motion } from "framer-motion";
import upstream from "@/assets/industry-upstream.jpg";
import midstream from "@/assets/industry-midstream.jpg";
import downstream from "@/assets/industry-downstream.jpg";
import valve from "@/assets/about-engineering.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Axion Engineering" },
      { name: "description", content: "Selected oil & gas engineering project case studies." },
    ],
  }),
  component: Projects,
});

const projects = [
  { img: midstream, name: "Trans-Gulf Pipeline Valve Package", scope: "Supply of 240 API 6D ball valves, 6\"–36\", Class 600–900 for a midstream operator.", deliverables: "FAT witness, MDR, on-site commissioning support.", outcome: "Delivered 4 weeks ahead of schedule; zero NCRs." },
  { img: downstream, name: "Refinery Compressor Overhaul", scope: "Major overhaul of two reciprocating compressors during planned shutdown.", deliverables: "Field engineering, rotor reconditioning, performance test.", outcome: "Restored design throughput; +6% efficiency gain." },
  { img: upstream, name: "Offshore Platform Sourcing Program", scope: "Strategic sourcing of long-lead instrumentation across 14 vendors.", deliverables: "Consolidated logistics, expediting, compliance dossier.", outcome: "$3.2M procurement saving; on-time platform handover." },
  { img: valve, name: "LNG Terminal QA/QC Campaign", scope: "Independent inspection of cryogenic valves and skids over 18 months.", deliverables: "1,800+ inspection reports, NDE coordination, FAT witnessing.", outcome: "100% audit pass rate during commissioning." },
];

function Projects() {
  return (
    <div>
      <PageHero eyebrow="Projects" title="Selected Engagements" desc="A snapshot of work delivered for upstream, midstream and downstream clients." />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="group rounded-2xl overflow-hidden border border-border/60 bg-card/40 hover:border-primary/40 transition-all hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute top-4 left-4 font-display text-xs tracking-widest text-primary bg-background/80 backdrop-blur px-3 py-1 rounded-full border border-primary/30">
                  CASE 0{i + 1}
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold leading-tight">{p.name}</h3>
                <dl className="mt-5 space-y-3 text-sm">
                  <Field label="Scope" value={p.scope} />
                  <Field label="Deliverables" value={p.deliverables} />
                  <Field label="Outcome" value={p.outcome} accent />
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1">{label}</dt>
      <dd className={accent ? "text-primary font-medium" : "text-foreground/90"}>{value}</dd>
    </div>
  );
}
