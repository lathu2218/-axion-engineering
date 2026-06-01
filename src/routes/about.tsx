import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./services";

import aboutImg from "@/assets/about-engineering.jpg";
import ceoImg from "@/assets/niranjan.jpg";
import cooImg from "@/assets/sounderrajan.jpg";
import directorImg from "@/assets/sakthivel.jpg";
import independentImg from "@/assets/ramesh.jpg";
import machineImg from "@/assets/machine.jpeg";

import {
  Target,
  Eye,
  Heart,
  Users,
  Briefcase,
  Globe,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Solids & Models Engineering" },
      {
        name: "description",
        content:
          "Learn more about Solids & Models Engineering, our mission, leadership team, and engineering expertise.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: Target,
    t: "Mission",
    d: "Partnering with clients to provide customized engineering and sourcing solutions efficiently and reliably.",
  },

  {
    icon: Eye,
    t: "Vision",
    d: "To become the preferred engineering and strategic sourcing partner for global industries.",
  },

  {
    icon: Heart,
    t: "Values",
    d: "Integrity, safety, accountability, technical excellence, and customer-centric execution.",
  },
];

const leadership = [
  {
    img: ceoImg,
    name: "Niranjan Parameswaran",
    role: "Chief Executive Officer",
    desc: "Experienced executive with 15+ years in engineering, sourcing, and international business leadership.",
  },

  {
    img: cooImg,
    name: "Sounderrajan Damodarasammy",
    role: "Chief Operating Officer",
    desc: "Specialist in engineering, sourcing, trade compliance, and industrial operational excellence.",
  },

  {
    img: directorImg,
    name: "Sakthivel Chinnaswamy",
    role: "Director of Engineering",
    desc: "20 years of engineering expertise in Oil & Gas, project management, and industrial systems.",
  },

  {
    img: independentImg,
    name: "Ramesh Sunderasan",
    role: "Independent Director",
    desc: "Currently serving as VP & Division CIO of Ryder with extensive enterprise leadership experience.",
  },
];

const timeline = [
  {
    year: "2009",
    t: "Industry Experience Foundation",
    d: "Leadership team gained extensive experience across Oil & Gas, Valve, Power, and Manufacturing industries.",
  },

  {
    year: "2017",
    t: "Engineering Expertise Expansion",
    d: "Expanded capabilities in engineering services, sourcing, QA/QC, and industrial project execution.",
  },

  {
    year: "2021",
    t: "SME Operations Development",
    d: "Strengthened engineering operations with highly skilled engineers, designers, and sourcing professionals.",
  },

  {
    year: "2023",
    t: "International Presence",
    d: "Established operational presence in Florida, USA through Solids and Models America LLP.",
  },

  {
    year: "2024",
    t: "Strategic Industrial Growth",
    d: "Expanded services across strategic sourcing, compressor services, API systems, and industrial engineering.",
  },
];

function About() {
  return (
    <div>

     {/* Hero */}
<section className="mx-auto max-w-7xl px-6 py-20">
  <div className="grid items-center gap-14 lg:grid-cols-2">

    <div className="space-y-6">
      <div className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
        About Us
      </div>
      <h1 className="font-heading text-5xl font-bold leading-tight md:text-6xl">
        Engineering Excellence Driven by Experience
      </h1>
      <p className="text-lg leading-8 text-muted-foreground">
        Customer-focused engineering, strategic sourcing, and industrial
        solutions built on technical expertise and operational excellence.
      </p>
    </div>

    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 blur-3xl" />
      <img
        src={machineImg}
        alt="Engineering Machine"
        className="relative w-full rounded-2xl border border-border/60 object-cover"
        loading="lazy"
      />
    </div>

  </div>
</section>

      {/* Company Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 blur-3xl" />

            <img
              src={aboutImg}
              alt="SME Engineering"
              className="relative w-full rounded-2xl border border-border/60"
              loading="lazy"
            />
          </div>

          <div className="space-y-6 leading-relaxed text-muted-foreground">

            <p className="text-lg">
              We are Solids and Models Engineering (SME), an engineering
              services firm delivering customer-specific solutions in product
              development, manufacturing, engineering services, and strategic
              sourcing.
            </p>

            <p>
              SME was founded by experienced professionals from Oil & Gas,
              Valve, Manufacturing, and Power Industries with the vision of
              bringing engineering excellence and strategic value to customers
              globally.
            </p>

            <p>
              Our leadership team brings extensive experience in engineering
              services, outsourcing, contracting business, sourcing operations,
              and project execution across multiple industrial sectors.
            </p>

            <p>
              Solids and Models Engineering Private Limited is registered in
              India with headquarters in Coimbatore, Tamil Nadu and operations
              in Florida, USA through Solids and Models America LLP.
            </p>

          </div>

        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">

          {[
            {
              icon: Users,
              title: "Experienced Team",
              desc: "Highly skilled engineers, designers, and industrial professionals.",
            },

            {
              icon: Briefcase,
              title: "Multi-Industry Expertise",
              desc: "Oil & Gas, Manufacturing, Power, Valves, and Compressor Systems.",
            },

            {
              icon: Globe,
              title: "Global Operations",
              desc: "Serving customers across India, USA, and international markets.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-7"
            >
              <item.icon className="mb-4 h-7 w-7 text-primary" />

              <div className="font-heading text-xl font-bold">
                {item.title}
              </div>

              <div className="mt-2 text-muted-foreground">
                {item.desc}
              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Vision Mission Values */}
      <section className="border-y border-border bg-muted/20">

        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-3">

          {values.map((v) => (
            <div
              key={v.t}
              className="glass-card rounded-2xl p-8"
            >
              <v.icon className="mb-5 h-8 w-8 text-primary" />

              <div className="font-heading text-2xl font-bold">
                {v.t}
              </div>

              <div className="mt-4 leading-7 text-muted-foreground">
                {v.d}
              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Leadership */}
    <section className="mx-auto max-w-7xl px-6 py-24">

  <div className="text-center">

    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
      Executive Team
    </p>

    <h2 className="mt-4 font-heading text-4xl font-bold">
      Leadership Team
    </h2>

  </div>

  <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

    {leadership.map((person) => (
      <div
        key={person.name}
        className="group overflow-hidden rounded-2xl border border-border bg-card text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
      >

        {/* Image */}
        <div className="overflow-hidden">
          <img
            src={person.img}
            alt={person.name}
            className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-6">

          <h3 className="text-xl font-semibold leading-tight">
            {person.name}
          </h3>

          <p className="mt-2 text-sm font-medium text-primary">
            {person.role}
          </p>

          <div className="mx-auto mt-4 h-px w-full bg-border" />

          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            {person.desc}
          </p>

          <button className="mt-6 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            View More
          </button>

        </div>

      </div>
    ))}

  </div>

</section>

      {/* Timeline */}
     <section className="border-t border-border bg-muted/10">

  <div className="mx-auto max-w-5xl px-6 py-24">

    <div className="mb-16 text-center">

      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
        Company Timeline
      </p>

      <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
        Our Journey
      </h2>

    </div>

    <div className="relative mx-auto max-w-3xl">

      {/* Center Line */}
      <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-border" />

      <div className="space-y-20">

        {timeline.map((item, index) => (
          <div
            key={item.year}
            className={`relative flex items-center ${
              index % 2 === 0
                ? "justify-start"
                : "justify-end"
            }`}
          >

            {/* Timeline Dot */}
            <div className="absolute left-1/2 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-background bg-primary shadow-lg" />

            {/* Content Card */}
            <div className="w-[45%] rounded-2xl border border-border bg-card p-6 shadow-sm">

              <div className="font-display text-sm tracking-[0.2em] text-primary">
                {item.year}
              </div>

              <h3 className="mt-2 text-xl font-bold">
                {item.t}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.d}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>

  </div>

</section>

    </div>
  );
}