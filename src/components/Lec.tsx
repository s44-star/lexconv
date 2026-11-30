import Link from "next/link";
import {
  byRegion,
  cedpCountries,
  iedpCountries,
  lecStatus,
  type Country,
  type PillarGroup,
} from "@/content/lec";

const lecNav = [
  { href: "/lec", label: "Overview" },
  { href: "/lec/iedp", label: "IEDP" },
  { href: "/lec/cedp", label: "CEDP" },
  { href: "/lec/approach", label: "Our approach" },
] as const;

/** Section navigation shared by every LEC page. */
export function LecNav({ current }: { current: (typeof lecNav)[number]["href"] }) {
  return (
    <nav aria-label="LEC" className="border-b border-line bg-surface">
      <div className="container-page flex items-center gap-x-1 overflow-x-auto py-2 text-[0.9375rem]">
        <span className="mr-2 shrink-0 font-semibold">LEC</span>
        {lecNav.map((item) => {
          const active = item.href === current;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={
                "inline-flex min-h-11 shrink-0 items-center rounded-sm px-2 font-medium " +
                (active ? "text-ink underline decoration-2 underline-offset-[0.4em]" : "text-muted hover:text-ink")
              }
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-sm font-medium">
      <span aria-hidden="true" className="size-2 rounded-full border-2 border-accent" />
      {children}
    </span>
  );
}

/** Plain statement of what exists today and what does not. */
export function LecStatusBox() {
  return (
    <aside aria-labelledby="status-heading" className="rounded-lg border-l-4 border-accent bg-surface p-6 sm:p-8">
      <h2 id="status-heading" className="text-xl font-semibold">
        Where things stand today
      </h2>
      <dl className="mt-4 space-y-4">
        {lecStatus.map((row) => (
          <div key={row.label} className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="font-semibold">{row.label}</dt>
            <dd className="text-muted">{row.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** LexConv → LEC → IEDP / CEDP. */
export function LecStructure() {
  return (
    <figure aria-labelledby="structure-caption">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto max-w-sm rounded-lg bg-ink px-5 py-4 text-bg">
          <p className="text-lg font-semibold">LexConv</p>
          <p className="text-sm opacity-85">Parent organisation</p>
        </div>
        <div aria-hidden="true" className="mx-auto h-8 w-px bg-line" />
        <div className="mx-auto max-w-sm rounded-lg border-2 border-accent bg-surface px-5 py-4">
          <p className="text-lg font-semibold">LEC</p>
          <p className="text-sm text-muted">LexConv Empowerment Council</p>
        </div>
        <div aria-hidden="true" className="mx-auto h-8 w-px bg-line" />
        <div aria-hidden="true" className="mx-auto hidden h-px w-1/2 bg-line sm:block" />
        <div className="grid gap-4 sm:mt-0 sm:grid-cols-2 sm:gap-6">
          <Link href="/lec/iedp" className="group block rounded-lg border border-line bg-surface px-5 py-4 hover:border-accent">
            <p className="text-lg font-semibold group-hover:text-accent">IEDP</p>
            <p className="text-sm text-muted">Island Education Development Program</p>
            <p className="mt-2 text-sm font-medium">{iedpCountries.length} island nations</p>
          </Link>
          <Link href="/lec/cedp" className="group block rounded-lg border border-line bg-surface px-5 py-4 hover:border-accent">
            <p className="text-lg font-semibold group-hover:text-accent">CEDP</p>
            <p className="text-sm text-muted">Continental Education Development Program</p>
            <p className="mt-2 text-sm font-medium">{cedpCountries.length} continental African countries</p>
          </Link>
        </div>
      </div>
      <figcaption id="structure-caption" className="sr-only">
        LexConv is the parent organisation. LEC, the LexConv Empowerment Council, sits within
        LexConv and runs two education programmes: IEDP for island nations and CEDP for continental
        African countries.
      </figcaption>
    </figure>
  );
}

const MAP_W = 1000;
const MAP_H = 280;
const LON_MIN = -25;
const LON_MAX = 185;
const LAT_MAX = 22;
const LAT_MIN = -36;
const x = (lon: number) => ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * MAP_W;
const y = (lat: number) => ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * MAP_H;

/**
 * Lightweight position map: a plain grid with each target country marked at its
 * approximate location. No coastline data, so it stays tiny on low-end phones.
 */
export function CountryMap({ show = "both" }: { show?: "both" | "iedp" | "cedp" }) {
  const islands = show === "cedp" ? [] : iedpCountries;
  const continental = show === "iedp" ? [] : cedpCountries;
  const meridians = [0, 30, 60, 90, 120, 150, 180];
  return (
    <figure>
      <div className="rounded-lg border border-line bg-surface p-3 sm:p-5">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="block h-auto w-full" role="img" aria-labelledby="map-title">
          <title id="map-title">
            Approximate locations of the target countries, from West Africa across the Indian Ocean
            to the Pacific.
          </title>
          <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="var(--band)" opacity="0.45" />
          {meridians.map((m) => (
            <line key={m} x1={x(m)} x2={x(m)} y1="0" y2={MAP_H} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <line x1="0" x2={MAP_W} y1={y(0)} y2={y(0)} stroke="var(--muted)" strokeWidth="1" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
          <text x={MAP_W - 8} y={y(0) - 8} textAnchor="end" fontSize="20" fill="var(--muted)">Equator</text>
          <text x={x(-20)} y={y(-22)} fontSize="24" fill="var(--muted)" letterSpacing="2">ATLANTIC</text>
          <text x={x(15)} y={y(-34) - 6} fontSize="24" fill="var(--muted)" letterSpacing="2">AFRICA</text>
          <text x={x(62)} y={y(-22)} fontSize="24" fill="var(--muted)" letterSpacing="2">INDIAN OCEAN</text>
          <text x={x(128)} y={y(16)} fontSize="24" fill="var(--muted)" letterSpacing="2">PACIFIC OCEAN</text>

          {continental.map((c) => (
            <rect key={c.name} x={x(c.lon) - 7} y={y(c.lat) - 7} width="14" height="14" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3.5">
              <title>{c.name} (CEDP)</title>
            </rect>
          ))}
          {islands.map((c) => (
            <circle key={c.name} cx={x(c.lon)} cy={y(c.lat)} r="8.5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2.5">
              <title>{c.name} (IEDP)</title>
            </circle>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        {islands.length > 0 && (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-3.5 rounded-full bg-accent" />
            IEDP island nations
          </span>
        )}
        {continental.length > 0 && (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-3.5 border-[3px] border-accent bg-surface" />
            CEDP continental countries
          </span>
        )}
        <span>Approximate locations.</span>
      </figcaption>
    </figure>
  );
}

/** Target countries grouped by region. Alphabetical within each region. */
export function CountryList({ countries }: { countries: Country[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {byRegion(countries).map((group) => (
        <section key={group.region} className="rounded-lg border border-line bg-surface p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">{group.region}</h3>
          <ul className="mt-3 space-y-1.5">
            {group.countries.map((c) => (
              <li key={c.name} className="text-lg font-medium">
                {c.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Numbered programme pillars or areas, in groups. Numbering runs across groups. */
export function PillarGroups({ groups }: { groups: PillarGroup[] }) {
  let n = 0;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {groups.map((group) => (
        <section key={group.title} className="rounded-lg border border-line bg-surface p-6">
          <h3 className="text-xl font-semibold">{group.title}</h3>
          <p className="mt-1.5 text-muted">{group.summary}</p>
          <ol className="mt-4 space-y-2 border-t border-line pt-4">
            {group.items.map((item) => {
              n += 1;
              return (
                <li key={item} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="font-semibold tabular-nums text-accent">{String(n).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-[1.75rem] font-semibold leading-tight sm:text-[2.25rem]">
      {children}
    </h2>
  );
}

/** Closing call to action for governments and institutions. */
export function LecContact({ email }: { email: string }) {
  return (
    <section aria-labelledby="lec-contact-heading" className="container-page mt-24">
      <div className="rounded-lg bg-ink px-6 py-10 text-bg sm:px-10 sm:py-14">
        <h2 id="lec-contact-heading" className="max-w-[26ch] text-[1.75rem] font-semibold leading-tight sm:text-[2.25rem]">
          For governments, institutions and development partners
        </h2>
        <p className="mt-4 max-w-[58ch] opacity-85">
          If you work in education or development in one of our target countries, or would like to
          contribute expertise, we would welcome a conversation. Write to us and the founder will
          reply personally.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${email}?subject=LEC`} className="btn bg-bg text-ink hover:bg-band focus-visible:outline-bg">
            E-mail us about LEC
          </a>
          <a href={`mailto:${email}`} className="font-medium underline underline-offset-4 focus-visible:outline-bg">
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
