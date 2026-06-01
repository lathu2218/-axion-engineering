import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/culture")({
  component: CulturePage,
});

function CulturePage() {
  return (
    <div className="bg-background text-foreground">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Culture & Ethics
            </p>

            <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">
              Integrity, Ethics & Responsible Engineering
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
              SME is committed to encouraging an organizational culture built on
              ethics, integrity, accountability, transparency, and responsible
              business practices across every level of the organization.
            </p>
          </div>

        </div>
      </section>

      {/* CEO Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <h2 className="font-display text-3xl font-bold">
              Leadership Commitment
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              SME continuously promotes ethical decision-making, professional
              accountability, and compliance with global standards of conduct.
              We are committed to building a workplace that values honesty,
              fairness, responsibility, and mutual respect.
            </p>

            <div className="mt-10 rounded-2xl border border-border bg-card p-8 shadow-sm">
              <p className="text-lg italic text-muted-foreground">
                “We are committed to the highest standards of ethics and
                integrity across all levels of our organization.”
              </p>

              <div className="mt-6">
                <h3 className="text-xl font-semibold">
                  Niranjan Parameswaran
                </h3>

                <p className="text-sm text-muted-foreground">
                  Chief Executive Officer
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
            <h3 className="text-2xl font-semibold">
              Our Ethical Principles
            </h3>

            <div className="mt-8 space-y-6">

              <div>
                <h4 className="font-semibold">Compliance & Accountability</h4>

                <p className="mt-2 text-muted-foreground leading-7">
                  We strictly comply with applicable laws, regulations,
                  contractual obligations, and international business standards.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Fair Competition</h4>

                <p className="mt-2 text-muted-foreground leading-7">
                  SME promotes honest and ethical competition while prohibiting
                  bribery, anti-competitive conduct, manipulation, or unlawful
                  business practices.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Respect & Diversity</h4>

                <p className="mt-2 text-muted-foreground leading-7">
                  We value every employee and maintain an inclusive,
                  discrimination-free, respectful, and professional workplace.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Confidentiality</h4>

                <p className="mt-2 text-muted-foreground leading-7">
                  All employees are responsible for protecting company,
                  customer, supplier, and intellectual property information.
                </p>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* Policy Highlights */}
      <section className="border-y border-border bg-muted/20">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Business Ethics Policy
            </p>

            <h2 className="mt-4 font-display text-4xl font-bold">
              Our Guide to Ethical Decision-Making
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              SME’s Business Ethics Policy serves as a framework for all
              employees, officers, and directors to make responsible and lawful
              decisions in alignment with our organizational values.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {[
              "Compliance with Laws & Regulations",
              "Conflict of Interest Prevention",
              "Fair Competition & Anti-Bribery",
              "Protection of Company Assets",
              "Accurate Books & Financial Records",
              "Employee Respect & Confidentiality",
              "Corporate Responsibility",
              "Internal Controls & Transparency",
              "Environmental, Health & Safety",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <h3 className="text-lg font-semibold">{item}</h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  SME maintains strict standards and procedures to ensure
                  responsible operations and professional conduct.
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Reporting Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Reporting & Transparency
            </p>

            <h2 className="mt-4 font-display text-4xl font-bold">
              Speak Up Without Fear
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              SME encourages employees and stakeholders to report concerns,
              ethical violations, or misconduct in good faith without fear of
              retaliation.
            </p>

            <div className="mt-10 space-y-4">

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Human Resources</h3>

                <p className="mt-2 text-muted-foreground">
                  hr@solidsandmodels.com
                </p>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-semibold">Chief Executive Officer</h3>

                <p className="mt-2 text-muted-foreground">
                  niranjan@solidsandmodels.com
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">

            <h3 className="text-2xl font-semibold">
              Areas of Reporting
            </h3>

            <div className="mt-8 space-y-5">

              {[
                "Diversity & Equal Opportunity",
                "Conflicts of Interest",
                "Legal & Regulatory Compliance",
                "Financial Integrity",
                "Environmental, Health & Safety",
                "Misuse of Company Assets",
                "Fraud or Misconduct",
                "Ethical Violations",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl border border-border px-5 py-4"
                >
                  <div className="h-2.5 w-2.5 rounded-full bg-primary"></div>

                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}