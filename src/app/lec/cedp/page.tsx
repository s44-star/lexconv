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
import { cedpAreas, cedpCountries, cedpDesignFactors } from "@/content/lec";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "CEDP: Continental Education Development Program",
  description:
    "CEDP is LEC's proposed education development programme for continental African countries: Burundi, Djibouti, Eswatini, Guinea-Bissau, Lesotho, Malawi, Rwanda and The Gambia.",
  path: "/lec/cedp",
});

const areaCount = cedpAreas.reduce((sum, g) => sum + g.items.length, 0);

export default function CedpPage() {
  return (
    <>
      <LecNav current="/lec/cedp" />

      <section className="container-page pt-14 sm:pt-20">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-semibold text-accent">A programme of LEC</p>
          <StatusBadge>Proposed programme</StatusBadge>
        </div>
        <h1 className="mt-3 max-w-[20ch] text-[2.375rem] font-semibold leading-[1.05] sm:text-[3.5rem]">
          CEDP: Continental Education Development Program
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg text-muted sm:text-xl">
          CEDP is LEC's education development programme for underserved, smaller and lower-income
          continental countries in Africa. Its aim is to help each country strengthen its education
          system with affordable, accessible, high-quality education suited to its national
          development needs.
        </p>
      </section>

      <section aria-labelledby="difference-heading" className="container-page mt-20">
        <div className="rounded-lg bg-band px-6 py-8 sm:px-10 sm:py-10">
          <h2 id="difference-heading" className="text-2xl font-semibold">
            Why a separate programme
          </h2>
          <p className="mt-3 max-w-[66ch] text-lg">
            Continental countries face different challenges from island nations: school
            infrastructure, access across large areas, student numbers and teacher capacity. CEDP is
            built around these, while{" "}
            <Link href="/lec/iedp" className="link">
              IEDP
            </Link>{" "}
            focuses on the ocean, environment and economy of island nations.
          </p>
        </div>
      </section>

      <section aria-labelledby="areas-heading" className="container-page mt-24">
        <SectionHeading id="areas-heading">CEDP programme areas: {areaCount} areas</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">Grouped into four themes.</p>
        <div className="mt-8">
          <PillarGroups groups={cedpAreas} />
        </div>
      </section>

      <section aria-labelledby="countries-heading" className="container-page mt-24">
        <SectionHeading id="countries-heading">CEDP country network</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          CEDP's {cedpCountries.length} target countries. These are the countries we hope to work
          with. No country has yet joined the programme, and each would take part only by its own
          government's decision.
        </p>
        <div className="mt-8">
          <CountryList countries={cedpCountries} />
        </div>
        <div className="mt-8">
          <CountryMap show="cedp" />
        </div>
      </section>

      <section aria-labelledby="design-heading" className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="design-heading">Designed for each country's reality</SectionHeading>
            <p className="mt-4 max-w-[52ch] text-lg">
              There is no single CEDP blueprint. Each country programme is designed around:
            </p>
          </div>
          <ul className="space-y-3 self-start">
            {cedpDesignFactors.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line pb-3 text-lg">
                <span aria-hidden="true" className="mt-3 size-2 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10">
          <Link href="/lec/approach" className="link">
            How we work with governments
          </Link>
        </p>
      </section>

      <LecContact email={company.email} />
    </>
  );
}
