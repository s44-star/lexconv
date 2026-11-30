/**
 * LEC: LexConv Empowerment Council, and its two education programmes.
 *
 * Accuracy rules for anyone editing this file:
 * - LEC is an initiative within LexConv. It is not a separately registered NGO,
 *   foundation or Section 8 company.
 * - IEDP and CEDP are proposed programmes. No government has approved, endorsed or
 *   partnered with either one. Change `status` only when that is no longer true.
 * - IEDP has 8 island nations and CEDP has 8 continental African countries
 *   (16 countries in total). Guinea-Bissau is a mainland country and belongs to CEDP only.
 *   The Maldives is not part of IEDP.
 * - Countries are listed alphabetically within each region. No country is singled out.
 */

export type Country = {
  name: string;
  region: string;
  /** Approximate latitude and longitude of the capital, for the overview map only. */
  lat: number;
  lon: number;
};

export type PillarGroup = {
  title: string;
  summary: string;
  items: string[];
};

export const lecStatus = [
  {
    label: "LEC",
    value:
      "An initiative within LexConv. It is not a separately registered NGO, foundation or Section 8 company.",
  },
  {
    label: "IEDP and CEDP",
    value: "Proposed programmes, currently in design.",
  },
  {
    label: "Government partnerships",
    value:
      "None are in place yet. Every country programme will be co-designed with, and approved by, that country's government before any activity begins.",
  },
] as const;

export const lecApproach = [
  { title: "Government and institutional cooperation", body: "Programmes are built with ministries and public institutions, not around them." },
  { title: "Education system development", body: "Strengthening whole systems: curriculum, teaching, assessment and school operations." },
  { title: "Human-capital development", body: "Skills that let people take part in, and lead, their country's development." },
  { title: "Science and technology advancement", body: "Scientific reasoning, computing and AI capability from school onwards." },
  { title: "Youth empowerment", body: "Pathways from school into further study, work and enterprise." },
  { title: "Women's economic participation", body: "Equal access to education, skills and economic opportunity." },
  { title: "Healthcare access and development", body: "Child health and wellbeing as a condition for learning." },
  { title: "Sustainable and green development", body: "Climate, energy, water and food knowledge suited to each country." },
  { title: "Local institutional capacity", body: "Building local teams and institutions that keep the work going." },
  { title: "International partnerships", body: "Academic and technical partners who bring specialist expertise." },
  { title: "Research and measurable outcomes", body: "Clear goals, independent evaluation and published results." },
] as const;

export const iedpCountries: Country[] = [
  { name: "Kiribati", region: "Pacific Ocean", lat: 1.4, lon: 173 },
  { name: "Nauru", region: "Pacific Ocean", lat: -0.5, lon: 166.9 },
  { name: "Solomon Islands", region: "Pacific Ocean", lat: -9.4, lon: 160 },
  { name: "Tuvalu", region: "Pacific Ocean", lat: -8.5, lon: 179.2 },
  { name: "Vanuatu", region: "Pacific Ocean", lat: -17.7, lon: 168.3 },
  { name: "Timor-Leste", region: "Southeast Asia", lat: -8.6, lon: 125.6 },
  { name: "Comoros", region: "Indian Ocean", lat: -11.7, lon: 43.3 },
  { name: "São Tomé and Príncipe", region: "Atlantic Ocean", lat: 0.3, lon: 6.7 },
];

export const cedpCountries: Country[] = [
  { name: "Burundi", region: "East Africa", lat: -3.4, lon: 29.4 },
  { name: "Djibouti", region: "East Africa", lat: 11.6, lon: 43.1 },
  { name: "Rwanda", region: "East Africa", lat: -1.9, lon: 30.1 },
  { name: "Eswatini", region: "Southern Africa", lat: -26.3, lon: 31.1 },
  { name: "Lesotho", region: "Southern Africa", lat: -29.3, lon: 27.5 },
  { name: "Malawi", region: "Southern Africa", lat: -13.9, lon: 33.8 },
  { name: "Guinea-Bissau", region: "West Africa", lat: 11.9, lon: -15.6 },
  { name: "The Gambia", region: "West Africa", lat: 13.5, lon: -16.6 },
];

export const totalCountries = iedpCountries.length + cedpCountries.length;

/** Groups countries by region, keeping the order regions first appear in. */
export function byRegion(countries: Country[]): Array<{ region: string; countries: Country[] }> {
  const groups: Array<{ region: string; countries: Country[] }> = [];
  for (const country of countries) {
    let group = groups.find((g) => g.region === country.region);
    if (!group) {
      group = { region: country.region, countries: [] };
      groups.push(group);
    }
    group.countries.push(country);
  }
  return groups;
}

export const iedpAmbition = [
  "Educational quality",
  "Affordability",
  "Accessibility",
  "Scientific learning",
  "Technology and AI capability",
  "Teacher excellence",
  "Child development",
  "Research and innovation",
  "Practical knowledge",
  "Readiness for the country's future economy and development",
] as const;

/** The 22 IEDP pillars, grouped. Numbers follow the programme's pillar list. */
export const iedpPillars: PillarGroup[] = [
  {
    title: "Learning and child development",
    summary:
      "Strong foundations, taught in a way that fits how children actually develop and learn.",
    items: [
      "Foundational education excellence",
      "Child psychology and developmental psychology",
      "Educational psychology and learning sciences",
      "Critical thinking, creativity and problem-solving",
      "Arts, sports and whole-child development",
    ],
  },
  {
    title: "Teacher development",
    summary:
      "Every improvement reaches children through teachers, so teachers come first.",
    items: ["Teacher training and professional development"],
  },
  {
    title: "Wellbeing, inclusion and safeguarding",
    summary: "Every child safe, healthy and able to learn, including children with disabilities.",
    items: [
      "Child health, wellbeing and safeguarding",
      "Inclusive education and disability accessibility",
    ],
  },
  {
    title: "Science, technology and AI",
    summary: "Hands-on science and computing, so children learn to build and question technology.",
    items: [
      "AI, computing, programming and digital literacy",
      "Robotics, electronics, IoT and engineering",
      "Scientific experiments and research",
    ],
  },
  {
    title: "Island geography, ocean and resources",
    summary:
      "Children learn to understand, study and responsibly use their own country's ocean, land, climate and resources.",
    items: [
      "Ocean and marine science",
      "Fisheries and marine-resource literacy",
      "GIS, mapping and satellite-data literacy",
      "Climate science and environmental education",
      "Renewable energy and solar technology",
      "Water systems and desalination",
      "Agriculture, hydroponics and food security",
    ],
  },
  {
    title: "Economy and enterprise",
    summary: "Practical knowledge of how an island economy works and how to build within it.",
    items: [
      "Maritime transport, logistics and trade",
      "Entrepreneurship and economic literacy",
    ],
  },
  {
    title: "Research, evaluation and ownership",
    summary: "Links to universities abroad, honest measurement, and skills that stay in the country.",
    items: [
      "International university and research partnerships",
      "Independent evaluation and local capacity transfer",
    ],
  },
];

export const iedpPrinciples = [
  { title: "National ownership", body: "Each country's government, educators and communities lead the design. The programme belongs to the country." },
  { title: "Child safeguarding", body: "Safeguarding policies are agreed before any work with children begins, and apply to everyone involved." },
  { title: "Affordability", body: "Designs must be affordable for the country to run itself over the long term." },
  { title: "Sustainability", body: "Skills and systems are transferred to local institutions, so results last beyond the programme." },
] as const;

/** The 13 CEDP programme areas, grouped. */
export const cedpAreas: PillarGroup[] = [
  {
    title: "Foundations and access",
    summary: "Every child able to read, count and reach a decent place to learn.",
    items: [
      "Foundational literacy and numeracy",
      "School infrastructure and learning environments",
      "Digital access and technology-enabled learning",
    ],
  },
  {
    title: "Teachers and children",
    summary: "Better teaching, grounded in how children develop, for every child.",
    items: [
      "Teacher training and professional development",
      "Child development and educational psychology",
      "Inclusive education",
      "Child wellbeing and safeguarding",
    ],
  },
  {
    title: "Science and skills",
    summary: "Practical science, computing and routes into skilled work.",
    items: [
      "AI, computing and STEM education",
      "Science laboratories and practical learning",
      "Technical and vocational education pathways",
    ],
  },
  {
    title: "Sustainability and evidence",
    summary: "Partners, funding and measurement that keep improvements going.",
    items: [
      "Research and university partnerships",
      "Education financing and long-term sustainability",
      "Monitoring, evaluation and measurable outcomes",
    ],
  },
];

export const cedpDesignFactors = [
  "Existing education infrastructure",
  "Student population",
  "Teacher capacity",
  "Economic conditions",
  "Government priorities",
] as const;

export const engagementSteps = [
  {
    title: "Listen",
    body: "Understand the country's national education priorities, existing plans and the work already under way, through dialogue with the ministry responsible for education.",
  },
  {
    title: "Co-design",
    body: "If the government welcomes it, design the programme together with the ministry, educators, communities and relevant institutions.",
  },
  {
    title: "Formal approval",
    body: "No activity begins in a country without the authorisation of its government and the relevant authorities.",
  },
  {
    title: "Pilot and measure",
    body: "Start at a scale the country chooses, with agreed goals, safeguarding in place and independent measurement.",
  },
  {
    title: "Scale and transfer",
    body: "Expand only what works, and transfer skills, systems and ownership to local institutions.",
  },
] as const;

export const commitments = [
  "We will not describe any government, university or organisation as a partner until it has formally agreed to be one.",
  "We will not begin any activity in a country without its government's authorisation.",
  "We will not publish statistics, budgets or results that we cannot show evidence for.",
  "We will put child safeguarding in place before any work that involves children.",
  "We will publish what we set out to achieve and how we measure it.",
] as const;
