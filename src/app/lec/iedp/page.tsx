import type { Metadata } from "next";
import Link from "next/link";
import {
  CountryList,
  CountryMap,
  LecContact,
  LecNav,
  PillarGroups,
  SectionHeading,
  StatusBadge,
} from "@/components/Lec";
import { company } from "@/content/company";
import { iedpAmbition, iedpCountries, iedpPillars, iedpPrinciples } from "@/content/lec";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "IEDP: Island Education Development Program",
  description:
    "IEDP is LEC's proposed education development programme for small island nations: Comoros, Kiribati, Nauru, São Tomé and Príncipe, Solomon Islands, Timor-Leste, Tuvalu and Vanuatu.",
  path: "/lec/iedp",
});

const pillarCount = iedpPillars.reduce((sum, g) => sum + g.items.length, 0);

export default function IedpPage() {
  return (
    <>
      <LecNav current="/lec/iedp" />

      <section className="container-page pt-14 sm:pt-20">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-semibold text-accent">A programme of LEC</p>
          <StatusBadge>Proposed programme</StatusBadge>
        </div>
        <h1 className="mt-3 max-w-[20ch] text-[2.375rem] font-semibold leading-[1.05] sm:text-[3.5rem]">
          IEDP: Island Education Development Program
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg text-muted sm:text-xl">
          Small island nations face particular geographic, economic, infrastructure and education
          challenges. IEDP is designed for them: education that children can be proud of, built
          with each country, and rooted in the ocean, land and future of that country.
        </p>
      </section>

      <section aria-labelledby="ambition-heading" className="container-page mt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="ambition-heading">Our ambition</SectionHeading>
            <p className="mt-4 max-w-[52ch] text-lg">
              To help participating island nations build education systems that aspire to be among
              the world's best in:
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-3 self-start sm:grid-cols-2">
            {iedpAmbition.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line pb-3">
                <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="more-heading" className="container-page mt-20">
        <div className="rounded-lg bg-band px-6 py-8 sm:px-10 sm:py-10">
          <h2 id="more-heading" className="text-2xl font-semibold">
            More than school improvement
          </h2>
          <p className="mt-3 max-w-[66ch] text-lg">
            IEDP also aims to help children understand their own country: its geography, ocean,
            environment, natural resources, economy and development opportunities. Through science
            and technology, the next generation can learn to study these and use them responsibly.
          </p>
        </div>
      </section>

      <section aria-labelledby="framework-heading" className="container-page mt-24">
        <SectionHeading id="framework-heading">The IEDP framework: {pillarCount} pillars</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          The pillars are grouped into seven areas. In each country, the government and educators
          decide which to prioritise and how.
        </p>
        <div className="mt-8">
          <PillarGroups groups={iedpPillars} />
        </div>
      </section>

      <section aria-labelledby="countries-heading" className="container-page mt-24">
        <SectionHeading id="countries-heading">IEDP country network</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          IEDP's {iedpCountries.length} target countries. These are the countries we hope to work
          with. No country has yet joined the programme, and each would take part only by its own
          government's decision.
        </p>
        <div className="mt-8">
          <CountryList countries={iedpCountries} />
        </div>
        <div className="mt-8">
          <CountryMap show="iedp" />
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="container-page mt-24">
        <SectionHeading id="principles-heading">Co-designed with each country</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          IEDP is designed locally with each country's government, educators and communities. Four
          conditions are not negotiable.
        </p>
        <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {iedpPrinciples.map((p) => (
            <li key={p.title} className="border-t-4 border-band pt-4">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/lec/approach" className="link">
            How we work with governments
          </Link>
          <span className="text-muted"> · </span>
          <Link href="/lec/cedp" className="link">
            CEDP, our programme for continental countries
          </Link>
        </p>
      </section>

      <LecContact email={company.email} />
    </>
  );
}
