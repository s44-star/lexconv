import type { Metadata } from "next";
import Link from "next/link";
import {
  CountryMap,
  LecContact,
  LecNav,
  LecStatusBox,
  LecStructure,
  SectionHeading,
} from "@/components/Lec";
import { company } from "@/content/company";
import { cedpCountries, iedpCountries, lecApproach, totalCountries } from "@/content/lec";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "LEC: LexConv Empowerment Council",
  description:
    "LEC is LexConv's institutional development initiative. It is designing two education programmes: IEDP for island nations and CEDP for continental African countries.",
  path: "/lec",
});

export default function LecPage() {
  return (
    <>
      <LecNav current="/lec" />

      <section className="container-page pt-14 sm:pt-20">
        <p className="font-semibold text-accent">An initiative of LexConv</p>
        <h1 className="mt-3 max-w-[20ch] text-[2.375rem] font-semibold leading-[1.05] sm:text-[3.5rem]">
          LEC: LexConv Empowerment Council
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg text-muted sm:text-xl">
          LEC designs, coordinates and supports long-term development programmes that build human
          capability, education, technology, institutional capacity and sustainable development.
          It works towards partnerships with governments, educational institutions, communities and
          development partners.
        </p>
        <div className="mt-10">
          <LecStatusBox />
        </div>
      </section>

      <section aria-labelledby="structure-heading" className="container-page mt-24">
        <SectionHeading id="structure-heading">How LEC fits within LexConv</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          LexConv is the parent organisation. Its commercial work covers monitoring, automation and
          software. LEC is its institutional development initiative, and runs two distinct education
          programmes for different geographical contexts.
        </p>
        <div className="mt-10">
          <LecStructure />
        </div>
      </section>

      <section aria-labelledby="vision-heading" className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="vision-heading">Our institutional vision</SectionHeading>
          </div>
          <div className="max-w-[62ch] space-y-4 text-lg">
            <p>
              Lasting development comes from strong institutions, not from one-off projects. LEC
              aims to become an institution that can design, coordinate and support development
              programmes over many years, working alongside the governments and communities they
              serve.
            </p>
            <p>
              We start with education, because it shapes every other part of a country's future.
              Different countries face different challenges, so LEC designs separate programmes for
              different contexts, and each country programme is shaped by that country.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="container-page mt-24">
        <SectionHeading id="approach-heading">What LEC works on</SectionHeading>
        <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {lecApproach.map((item) => (
            <li key={item.title} className="border-t-4 border-band pt-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="programmes-heading" className="container-page mt-24">
        <SectionHeading id="programmes-heading">Two education programmes, {totalCountries} countries</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-muted">
          Island nations and continental countries face different challenges, so they need
          different programmes. Both are proposed and are being designed now.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">IEDP</h3>
            <p className="text-muted">Island Education Development Program</p>
            <p className="mt-4">
              For small island nations with particular geographic, economic, infrastructure and
              education challenges. Education that also helps children understand their country's
              ocean, environment and resources.
            </p>
            <p className="mt-4 text-sm font-medium">
              {iedpCountries.length} island nations:{" "}
              <span className="font-normal text-muted">{iedpCountries.map((c) => c.name).join(", ")}</span>
            </p>
            <div className="mt-6 pt-2 md:mt-auto">
              <Link href="/lec/iedp" className="btn btn-primary">
                About IEDP
              </Link>
            </div>
          </article>
          <article className="flex flex-col rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">CEDP</h3>
            <p className="text-muted">Continental Education Development Program</p>
            <p className="mt-4">
              For underserved, smaller and lower-income continental countries in Africa. Affordable,
              accessible, high-quality education suited to each country's development needs.
            </p>
            <p className="mt-4 text-sm font-medium">
              {cedpCountries.length} countries:{" "}
              <span className="font-normal text-muted">{cedpCountries.map((c) => c.name).join(", ")}</span>
            </p>
            <div className="mt-6 pt-2 md:mt-auto">
              <Link href="/lec/cedp" className="btn btn-primary">
                About CEDP
              </Link>
            </div>
          </article>
        </div>
        <div className="mt-10">
          <CountryMap />
        </div>
      </section>

      <section aria-labelledby="how-heading" className="container-page mt-24">
        <SectionHeading id="how-heading">How we work with governments</SectionHeading>
        <p className="mt-3 max-w-[62ch] text-lg">
          Every country programme starts with listening to that country's priorities. Nothing begins
          without the government's authorisation, and nothing is claimed before it is true.
        </p>
        <Link href="/lec/approach" className="btn btn-secondary mt-6">
          Read our approach
        </Link>
      </section>

      <LecContact email={company.email} />
    </>
  );
}
