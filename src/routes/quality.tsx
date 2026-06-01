import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, FileCheck, ClipboardCheck, Award, CheckCircle2, Workflow } from "lucide-react";
import { PageHero } from "./services";
import { motion } from "framer-motion";

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: [
      { title: "Quality & Compliance — Axion Engineering" },
      { name: "description", content: "API 6D, QA/QC procedures, inspection workflow and certifications dashboard." },
    ],
  }),
  component: Quality,
});

const standards = [
  { code: "API 6D", title: "Pipeline Valves", desc: "Specification for pipeline and piping valves." },
  { code: "API Q1", title: "Quality Management", desc: "Quality system for the petroleum and natural gas industry." },
  { code: "ISO 9001", title: "Quality Systems", desc: "Internationally recognized QMS." },
  { code: "ASME B16.34", title: "Valves Flanged", desc: "Pressure and temperature ratings for valves." },
  { code: "NACE MR0175", title: "Sour Service", desc: "Materials for use in H2S environments." },
  { code: "EN 10204 3.2", title: "Material Certs", desc: "Inspection certificates with third-party validation." },
];

const workflow = [
  { step: "01", t: "ITP Development", d: "Inspection & Test Plan agreed with client and vendor." },
  { step: "02", t: "Pre-Production Meeting", d: "Drawings, materials and procedures reviewed." },
  { step: "03", t: "In-Process NDE", d: "RT, UT, MT, PT performed at hold points." },
  { step: "04", t: "FAT Witness", d: "Pressure, functional and performance testing witnessed." },
  { step: "05", t: "Final Dossier", d: "Manufacturing Data Record compiled and released." },
];

function Quality() {
  return (
    <div>
      <PageHero eyebrow="Quality & Compliance" title="A Compliance-First Operating Model" desc="Every project is governed by traceable procedures aligned with international standards." />

      <section className="mx-auto max-w-7xl px-6 py-20">
        {/* Dashboard tiles */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {[
            { icon: ShieldCheck, label: "Standards Tracked", value: "24+" },
            { icon: FileCheck, label: "Inspection Reports / yr", value: "1,200" },
            { icon: ClipboardCheck, label: "Audit Pass Rate", value: "100%" },
            { icon: Award, label: "Certified Inspectors", value: "18" },
          ].map(t => (
            <div key={t.label} className="glass-card rounded-xl p-6">
              <t.icon className="h-6 w-6 text-primary mb-3" />
              <div className="font-display text-3xl font-bold">{t.value}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{t.label}</div>
            </div>
          ))}
        </div>

        {/* Workflow */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Workflow className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-2xl md:text-3xl font-bold">Inspection Workflow</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent md:left-1/2" />
            <div className="space-y-6">
              {workflow.map((w, i) => (
                <motion.div
                  key={w.step}
                  initial={{ opacity: 0, x: i % 2 ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12"} pl-16 md:pl-0`}
                >
                  <div className={`absolute left-4 md:left-auto ${i % 2 ? "md:-left-3" : "md:-right-3"} top-5 h-6 w-6 rounded-full border-2 border-primary bg-background flex items-center justify-center`}>
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="glass-card rounded-xl p-6">
                    <div className="font-display text-xs text-primary mb-1">STEP {w.step}</div>
                    <div className="font-semibold text-lg">{w.t}</div>
                    <div className="text-sm text-muted-foreground mt-1">{w.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Standards grid */}
        <div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8">Standards & Certifications</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {standards.map(s => (
              <div key={s.code} className="rounded-xl border border-border/60 bg-card/40 p-6 hover:border-primary/40 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="font-display text-sm font-bold text-primary tracking-wider">{s.code}</div>
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                </div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
