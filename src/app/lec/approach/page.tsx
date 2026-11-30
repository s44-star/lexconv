import type { Metadata } from "next";
import { LecContact, LecNav, LecStatusBox, SectionHeading } from "@/components/Lec";
import { company } from "@/content/company";
import { commitments, engagementSteps } from "@/content/lec";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our approach: government and institutional collaboration",
  description:
    "How LEC works with governments, institutions and international partners on its education programmes, and the commitments it keeps.",
  path: "/lec/approach",
});

export default function ApproachPage() {
  return (
    <>
      <LecNav current="/lec/approach" />

      <section className="container-page pt-14 sm:pt-20">
        <p className="font-semibold text-accent">LEC</p>
        <h1 className="mt-3 max-w-[20ch] text-[2.375rem] font-semibold leading-[1.05] sm:text-[3.5rem]">
          Our approach to working with governments
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg text-muted sm:text-xl">
          Education systems belong to the countries that run them. LEC's role is to bring expertise,
          partners and long-term support to plans a government chooses, never to impose a programme
          from outside.
        </p>
      </section>

      <section aria-labelledby="steps-heading" className="container-page mt-20">
        <SectionHeading id="steps-heading">How a country programme would develop</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          The steps we intend to follow with every country. Each one happens only if the country
          wants to continue.
        </p>
        <ol className="mt-8 space-y-4">
          {engagementSteps.map((step, i) => (
            <li key={step.title} className="grid gap-4 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[3.5rem_12rem_1fr] sm:items-baseline sm:p-6">
              <span className="text-2xl font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cooperation-heading" className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="cooperation-heading">International cooperation</SectionHeading>
            <div className="mt-4 max-w-[60ch] space-y-4">
              <p>
                No single organisation has every skill a national education programme needs. LEC
                intends to bring in universities, research institutions and specialist technical
                partners from around the world, in areas such as learning sciences, child
                development, AI and computing, ocean science and climate.
              </p>
              <p>
                Partners will be named on this site only once they have formally agreed to work with
                us.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-[1.75rem] font-semibold leading-tight sm:text-[2.25rem]">Evaluation and ownership</h2>
            <div className="mt-4 max-w-[60ch] space-y-4">
              <p>
                Every country programme will have clear goals agreed with the government, and
                independent evaluation of whether they are met.
              </p>
              <p>
                Success means the country no longer needs us: local teachers, institutions and
                officials run and improve the system themselves.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="commitments-heading" className="container-page mt-24">
        <SectionHeading id="commitments-heading">Our commitments</SectionHeading>
        <ul className="mt-8 max-w-3xl space-y-3">
          {commitments.map((c) => (
            <li key={c} className="flex gap-3 border-b border-line pb-3 text-lg">
              <span aria-hidden="true" className="mt-1 shrink-0 font-semibold text-accent">✓</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-24">
        <LecStatusBox />
      </section>

      <LecContact email={company.email} />
    </>
  );
}
