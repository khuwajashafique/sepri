import {
  InstituteStore,
  MacroYearRecord,
  PolicyHorizon,
  PolicyRecommendation,
  PolicyStatus,
  Publication,
  PublicationStatus,
  PublicationType,
  RegionFocus,
  ScholarProfile,
  SindhBudgetComponent,
  SindhFiscalRecord,
  SindhLiteracyMetric,
  SindhSectorShare,
  ThinkTankEvent,
} from '../types/thinktank';

export const HERO_IMAGE = '/src/assets/images/hero_karachi_port_1798630003977.jpg';
export const AGRI_IMAGE = '/src/assets/images/pub_sindh_agri_1798630004765.jpg';
export const TECH_IMAGE = '/src/assets/images/pub_karachi_tech_1798630005352.jpg';
export const WIND_IMAGE = '/src/assets/images/pub_renewable_sindh_1798630004560.jpg';
export const FORUM_IMAGE = '/src/assets/images/event_policy_forum_1798631449989.jpg';
export const TRANSIT_IMAGE = '/src/assets/images/pub_karachi_transit_1798631450167.jpg';

export const RESEARCH_PILLARS = [
  {
    id: 'Macro & Growth',
    title: 'Macroeconomics & Monetary',
    desc: 'Inflation anchoring, credit allocation, real interest rates, and growth diagnostics.',
  },
  {
    id: 'Fiscal & Agriculture',
    title: 'Sindh Fiscal & Rural Economy',
    desc: 'Sub-national revenue mobilization, SRB capacity, water pricing, and agri-modernization.',
  },
  {
    id: 'Digital Economy & Trade',
    title: 'Trade, Ports & Digital Services',
    desc: 'Export competitiveness, Karachi maritime logistics, and fintech/IT services scaling.',
  },
  {
    id: 'Energy & Climate',
    title: 'Energy, Climate & Human Capital',
    desc: 'Renewable grid wheeling, coastal resilience, urban transit, and foundational literacy.',
  },
];

export const INITIAL_MACRO_SERIES: MacroYearRecord[] = [
  {
    fy: 'FY19',
    gdpGrowth: 1.91,
    cpiInflation: 6.8,
    policyRateEnd: 12.25,
    remittancesUsdB: 21.8,
    goodsExportsUsdB: 24.3,
    currentAccountUsdB: -13.4,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY20',
    gdpGrowth: -0.94,
    cpiInflation: 10.7,
    policyRateEnd: 7.0,
    remittancesUsdB: 23.1,
    goodsExportsUsdB: 22.5,
    currentAccountUsdB: -4.4,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY21',
    gdpGrowth: 5.77,
    cpiInflation: 8.9,
    policyRateEnd: 7.0,
    remittancesUsdB: 29.4,
    goodsExportsUsdB: 25.6,
    currentAccountUsdB: -2.8,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY22',
    gdpGrowth: 6.1,
    cpiInflation: 12.15,
    policyRateEnd: 13.75,
    remittancesUsdB: 31.3,
    goodsExportsUsdB: 32.5,
    currentAccountUsdB: -17.5,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY23',
    gdpGrowth: -0.21,
    cpiInflation: 29.18,
    policyRateEnd: 22.0,
    remittancesUsdB: 27.3,
    goodsExportsUsdB: 27.9,
    currentAccountUsdB: -3.3,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY24',
    gdpGrowth: 2.5,
    cpiInflation: 23.4,
    policyRateEnd: 20.5,
    remittancesUsdB: 30.3,
    goodsExportsUsdB: 31.0,
    currentAccountUsdB: -0.7,
    dataStatus: 'Revised',
  },
  {
    fy: 'FY25',
    gdpGrowth: 2.7,
    cpiInflation: 5.9,
    policyRateEnd: 11.0,
    remittancesUsdB: 38.0,
    goodsExportsUsdB: 32.3,
    currentAccountUsdB: 1.9,
    dataStatus: 'Provisional',
  },
  {
    fy: 'FY26',
    gdpGrowth: 3.7,
    cpiInflation: 7.4,
    policyRateEnd: 12.0,
    remittancesUsdB: 41.5,
    goodsExportsUsdB: 32.5,
    currentAccountUsdB: -0.8,
    dataStatus: 'Estimate',
  },
];

export const INITIAL_SRB_SERIES: SindhFiscalRecord[] = [
  {
    fy: 'FY24',
    srbCollectionPkrB: 236.8,
    yoyGrowthPct: null,
    note: 'Sindh Revenue Board audited annual collection (Sales Tax on Services).',
  },
  {
    fy: 'FY25',
    srbCollectionPkrB: 306.6,
    yoyGrowthPct: 29.5,
    note: 'Includes record June 2025 collection (Rs 40.5B); 46.4% share of provincial pool.',
  },
  {
    fy: 'FY26',
    srbCollectionPkrB: 370.1,
    yoyGrowthPct: 20.7,
    note: 'Actual reported Rs 370.064B; digital onboarding initiated for Agricultural Income Tax.',
  },
];

export const SINDH_BUDGET_FY26: SindhBudgetComponent[] = [
  { category: 'Federal NFC Transfers', amountPkrB: 2090, sharePct: 60.5 },
  { category: 'Own-Source Tax (SRB & Other)', amountPkrB: 660, sharePct: 19.1 },
  { category: 'Non-Tax & Federal Grants', amountPkrB: 442, sharePct: 12.8 },
  { category: 'Capital & Financing Receipts', amountPkrB: 260, sharePct: 7.6 },
];

export const SINDH_SECTOR_SHARES: SindhSectorShare[] = [
  {
    sector: 'Manufacturing',
    sindhNationalShareLow: 37,
    sindhNationalShareHigh: 46,
    midpointPct: 41.5,
    context: 'Large-scale textiles, autos, pharma, and industrial estates in Karachi, Kotri & Nooriabad.',
  },
  {
    sector: 'Nominal GDP',
    sindhNationalShareLow: 30,
    sindhNationalShareHigh: 33,
    midpointPct: 31.5,
    context: 'Second-largest provincial economy anchored by Karachi port and financial services.',
  },
  {
    sector: 'Services & Finance',
    sindhNationalShareLow: 22,
    sindhNationalShareHigh: 28,
    midpointPct: 25.0,
    context: 'Banking headquarters, capital markets (PSX), logistics, and expanding ICT exports.',
  },
  {
    sector: 'Agriculture',
    sindhNationalShareLow: 21,
    sindhNationalShareHigh: 28,
    midpointPct: 24.5,
    context: 'Cotton, rice, wheat, sugarcane, mango horticulture, livestock, and Arabian Sea fisheries.',
  },
];

export const SINDH_LITERACY_METRICS: SindhLiteracyMetric[] = [
  {
    segment: 'Urban Sindh',
    ratePct: 76.5,
    sourceNote: 'PBS / PSLM indicative urban bracket (75%–78% range, Karachi & Hyderabad).',
  },
  {
    segment: 'Sindh Male (10+)',
    ratePct: 72.4,
    sourceNote: 'PBS / PSLM & HIES compiled provincial series.',
  },
  {
    segment: 'Sindh Overall (10+)',
    ratePct: 61.8,
    sourceNote: '2023 Census & PSLM aligned provincial benchmark.',
  },
  {
    segment: 'Sindh Female (10+)',
    ratePct: 49.9,
    sourceNote: '22.5 percentage-point gender gap vs. male literacy.',
  },
  {
    segment: 'Rural Sindh',
    ratePct: 42.2,
    sourceNote: '34.3 percentage-point spatial gap vs. urban centers.',
  },
];

export const SCHOLARS: ScholarProfile[] = [
  {
    id: 'sch-1',
    name: 'Dr. Kamran Memon',
    initials: 'KM',
    role: 'Executive Director & Lead Economist',
    program: 'Macroeconomics & Monetary Policy',
    bio: 'Advises provincial and federal stakeholders on inflation targeting, debt sustainability, and trade diversification across South Asia.',
    focusAreas: ['Monetary Cycles', 'Balance of Payments', 'Growth Strategy'],
  },
  {
    id: 'sch-2',
    name: 'Tariq Jamali',
    initials: 'TJ',
    role: 'Senior Fellow',
    program: 'Public Finance & Rural Economy',
    bio: 'Specializes in intergovernmental fiscal transfers, provincial revenue boards, agricultural taxation, and Indus basin water governance.',
    focusAreas: ['SRB & Tax Reform', 'NFC Award', 'Irrigation Policy'],
  },
  {
    id: 'sch-3',
    name: 'Sana Qureshi',
    initials: 'SQ',
    role: 'Fellow',
    program: 'Trade, Ports & Digital Services',
    bio: 'Researches export-led services clustering, fintech regulatory frameworks, maritime freight efficiency, and urban labor mobility.',
    focusAreas: ['IT Exports', 'Karachi Logistics', 'Female Employment'],
  },
  {
    id: 'sch-4',
    name: 'Nadeem Laghari',
    initials: 'NL',
    role: 'Fellow',
    program: 'Energy Economics & Climate',
    bio: 'Works on bilateral green power wheeling, industrial decarbonization, and climate-resilient infrastructure financing in southern Pakistan.',
    focusAreas: ['Wind-Solar Grid', 'CBAM Readiness', 'Energy Pricing'],
  },
  {
    id: 'sch-5',
    name: 'Dr. Mehwish Abbasi',
    initials: 'MA',
    role: 'Senior Research Economist',
    program: 'Human Capital & Education',
    bio: 'Focuses on district-level foundational literacy, public expenditure tracking, and outcome-based education financing across interior Sindh.',
    focusAreas: ['PSLM Diagnostics', 'Gender Parity', 'Social Protection'],
  },
];

export const INITIAL_EVENTS: ThinkTankEvent[] = [
  {
    id: 'evt-01',
    title: 'FY2027 Macroeconomic Outlook: Turning Stability into Private Investment',
    format: 'Public Symposium',
    date: '2027-01-22',
    timeLabel: '14:30 – 17:00 PKT',
    location: 'Karachi · Maritime Policy Hall',
    summary:
      'Flagship half-day convening examining Pakistan’s monetary posture, global oil pass-through risks, and strategies to lift investment-to-GDP through provincial competitiveness.',
    speakers: ['Dr. Kamran Memon', 'Sana Qureshi', 'Industry & Banking Roundtable'],
    isUpcoming: true,
    registeredCount: 142,
  },
  {
    id: 'evt-02',
    title: 'Modernizing Rural Revenue: Agricultural Income Tax & Canal Equity',
    format: 'Policy Roundtable',
    date: '2027-02-09',
    timeLabel: '10:30 – 13:00 PKT',
    location: 'Hyderabad · Indus Civic Forum',
    summary:
      'Technical working dialogue with growers’ associations, revenue officials, and irrigation engineers on digital AIT onboarding and tail-end water transparency.',
    speakers: ['Tariq Jamali', 'Irrigation & Revenue Delegates'],
    isUpcoming: true,
    registeredCount: 64,
  },
  {
    id: 'evt-03',
    title: 'Green Power Wheeling & Export Compliance in Sindh’s Industrial Belts',
    format: 'Virtual Briefing',
    date: '2027-02-25',
    timeLabel: '16:00 – 17:15 PKT',
    location: 'Live Online Seminar',
    summary:
      'Briefing for textile, automotive, and pharmaceutical exporters on Jhimpir hybrid wind-solar contracts, CTBCM wheeling charges, and EU carbon border readiness.',
    speakers: ['Nadeem Laghari', 'Export Manufacturers Panel'],
    isUpcoming: true,
    registeredCount: 218,
  },
  {
    id: 'evt-04',
    title: 'Closing Sindh’s Urban–Rural Literacy Divide: Evidence from the 2023 Census',
    format: 'Research Seminar',
    date: '2026-11-12',
    timeLabel: '15:00 – 16:30 PKT',
    location: 'Karachi · SEPRI Library Room',
    summary:
      'Review of district-level literacy gaps, teacher-attendance reforms, and conditional secondary-school stipends for girls across interior districts.',
    speakers: ['Dr. Mehwish Abbasi'],
    isUpcoming: false,
    registeredCount: 95,
  },
];

export const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-001',
    refCode: 'SEPRI-RR-2026-01',
    title: 'From Stabilization to Productivity: A Coastal Growth Compact for Sindh and Pakistan',
    subtitle:
      'Translating FY2025–26 macroeconomic calm into durable export competitiveness, port efficiency, and urban fiscal autonomy.',
    type: PublicationType.ResearchReport,
    topic: 'Macro & Growth',
    region: RegionFocus.SindhProvince,
    author: 'Dr. Kamran Memon & Ayesha Soomro',
    authorRole: 'Executive Director & Senior Economist',
    publishedDate: '2026-11-18',
    readTimeMinutes: 14,
    status: PublicationStatus.Published,
    featured: true,
    coverImage: HERO_IMAGE,
    coverCaption:
      'Fig. 1 — Deep-water container terminal and coastal skyline in Karachi, gateway to Pakistan’s seaborne merchandise trade.',
    summary:
      'Following sharp disinflation in FY2025 and a rebound toward 3.7% real GDP growth in FY2026, Pakistan still faces a structural ceiling: investment-to-GDP remains too low to absorb new labor entrants. Because Sindh contributes 30%–33% of nominal GDP and 37%–46% of national manufacturing, unlocking port-led export logistics, reliable energy wheeling, and predictable municipal finance in Karachi is the fastest lever for national productivity.',
    keyTakeaways: [
      'Macro stabilization has paused balance-of-payments distress, yet goods exports remain flat near USD 32.3B–32.5B—far below remittance inflows (~USD 41.5B annualized).',
      'Sindh Revenue Board expanded collections by 56% over two fiscal years (Rs 236.8B in FY24 to Rs 370.1B in FY26), demonstrating that sub-national tax administration can outperform baseline targets.',
      'Reallocating transport capex toward dedicated freight rail and BRT feeder links reduces unit export turnaround costs for industrial clusters across Karachi.',
    ],
    bodyMarkdown: `Pakistan exits the FY2025–FY2026 stabilization window with stronger foreign exchange buffers and markedly lower inflation than the 29.18% peak recorded in FY2023. Yet stabilization is a floor, not a growth strategy. Real GDP growth hovering near 3.7% remains insufficient to expand real wages or generate productive urban employment for Pakistan's rapidly growing workforce.

Nowhere is this productivity gap more consequential than in Sindh. According to national accounts benchmarks and the 7th Population and Housing Census (2023), Sindh houses 55.7 million residents—nearly 23% of the country—while generating roughly a third of national GDP and over two-fifths of industrial manufacturing.

## 1. The External Balance Paradox

Pakistan's external account shifted from chronic deficits to a historic surplus in FY2025 (approximately USD 1.9B) before moderating in FY2026 amid renewed energy price volatility. However, this improvement leaned heavily on surging workers' remittances (rising from USD 27.3B in FY23 to USD 38.0B in FY25 and tracking above USD 41B in FY26) rather than merchandise export expansion.

> A remittance-buffered current account reduces acute currency risk, but only tradeable productivity in manufacturing, agri-processing, and digital services compounds per-capita income.

| Fiscal Year | Real GDP Growth | Annual CPI Inflation | Remittances (USD B) | Goods Exports (USD B) | Current Account (USD B) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FY2023 | -0.21% | 29.18% | $27.3B | $27.9B | -$3.3B |
| FY2024 | 2.50% | 23.40% | $30.3B | $31.0B | -$0.7B |
| FY2025 (Prov.) | 2.70% | 5.90% | $38.0B | $32.3B | +$1.9B |
| FY2026 (Est.) | 3.70% | 7.40% | $41.5B | $32.5B | -$0.8B |

## 2. Sub-National Fiscal Capacity as a Reform Anchor

A bright spot in Pakistan's fiscal landscape is the **Sindh Revenue Board (SRB)**. Between FY2024 and FY2026, SRB collections rose from Rs 236.8B to Rs 370.1B—accounting for 46.4% of Pakistan's provincial sales tax on services pool in FY2025. Despite this success, provincial expenditure remains heavily tilted toward federal NFC transfers (roughly Rs 2.09 trillion of the Rs 3.45 trillion FY2026 budget outlay), leaving municipal agencies underfunded relative to Karachi's 20.3 million urban footprint.

## 3. Three Levers for Coastal Growth

- **Unified Maritime & Freight Governance:** Integrate Port Qasim, KPT container dwell telemetry, and dedicated off-peak freight corridors to reduce export turnaround times by 30%.
- **Service-Led Export Clustering:** Pair simplified SRB registration for IT exporters with fiber-resilient commercial zones along Shahrah-e-Faisal and Clifton.
- **Ring-Fenced Municipal Transfers:** Tie formula-based urban infrastructure grants directly to audited property tax digitization and water-meter collection improvements.`,
    recommendations: [
      {
        action: 'Establish a Joint Karachi Port–Freight Rail Decongestion Corridor with time-bound gate dwell SLAs.',
        agency: 'Ministry of Maritime Affairs & Govt. of Sindh Transport Dept.',
        horizon: PolicyHorizon.Medium,
        expectedOutcome: 'Cut container inland turnaround delays by 25–30% across industrial zones.',
      },
      {
        action: 'Introduce automated single-window SRB compliance and multi-year tax certainty for IT/ITeS firms.',
        agency: 'Sindh Revenue Board (SRB) & PSEB',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Accelerate Karachi share of Pakistan’s USD 4B+ digital services exports.',
      },
      {
        action: 'Create formula-based capital grants to Karachi municipal bodies linked to verified digital property cadastres.',
        agency: 'Sindh Finance Department',
        horizon: PolicyHorizon.Structural,
        expectedOutcome: 'Raise municipal own-source revenues and stabilize water/transit maintenance.',
      },
    ],
    sources: [
      'Pakistan Bureau of Statistics (PBS) — National Accounts (Base 2015–16) & 7th Population and Housing Census (2023).',
      'State Bank of Pakistan (SBP) — Monetary Policy Statements & External Sector Statistics (FY2019–FY2026).',
      'Sindh Revenue Board (SRB) — Annual Revenue Performance Reports (FY2024–FY2026).',
      'World Bank — Pakistan Development Update (stabilization and medium-term structural reform projections).',
      'Reporting note: FY2025 figures reflect provisional reconciliations; FY2026 macroeconomic indicators reflect latest official estimates through December 2026.',
    ],
    updatedAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'pub-002',
    refCode: 'SEPRI-PB-2026-04',
    title: 'Digitizing Agricultural Income Tax and Canal Water Pricing in Interior Sindh',
    subtitle:
      'Building equitable provincial revenue while funding climate-resilient irrigation for cotton, rice, and wheat smallholders.',
    type: PublicationType.PolicyBrief,
    topic: 'Fiscal & Agriculture',
    region: RegionFocus.InteriorSindh,
    author: 'Tariq Jamali',
    authorRole: 'Senior Fellow, Public Finance',
    publishedDate: '2026-10-29',
    readTimeMinutes: 7,
    status: PublicationStatus.Published,
    coverImage: AGRI_IMAGE,
    coverCaption:
      'Fig. 2 — Canal-fed alluvial parcels along the lower Indus basin require modern metering and equitable land-record integration.',
    summary:
      'Sindh generates 21%–28% of Pakistan’s agricultural output, yet rural infrastructure faces chronic underinvestment and recurrent flood shocks. Digital onboarding for the Sindh Agricultural Income Tax (AIT) offers a credible path to broaden the tax base fairly—provided proceeds are transparently earmarked for lined distributaries and cold-chain storage.',
    keyTakeaways: [
      'Linking satellite crop-sowing maps to Sindh Land Records eliminates manual self-assessment disputes and protects smallholder farmers below exemption thresholds.',
      'Transparently dedicating a share of AIT receipts to head-to-tail canal desilting builds local taxpayer compliance across farming unions.',
      'Post-harvest cold-chain hubs near Mirpurkhas and Larkana can reduce perishable horticulture losses by an estimated 18%–22%.',
    ],
    bodyMarkdown: `Sindh's rural economy anchors the livelihoods of over half its population outside Karachi. While fertile alluvial plains yield major national shares of cotton, rice, wheat, sugarcane, and mango horticulture, outdated irrigation governance and low rural capital investment erode farm yields per cubic meter of water.

## Aligning Taxation with Irrigation Service Quality

The recent launch of digital onboarding for the **Sindh Agricultural Income Tax (AIT)** represents a pivotal institutional reform. Historically, agricultural taxation suffered from fragmented record-keeping and weak enforcement on high-income commercial landholdings while leaving subsistence growers vulnerable to informal rents.

> Rural taxpayers comply when fiscal extraction is visibly tied to reliable tail-end canal delivery and transparent land registries.

To make AIT politically durable and fiscally meaningful, policymakers should adopt a **two-track sequencing model**: focus initial digital audits strictly on large commercial estates using satellite yield verification, while simultaneously returning 40% of incremental revenue to district water-course rehabilitation funds.`,
    recommendations: [
      {
        action: 'Deploy satellite-verified crop registries integrated with the SRB digital AIT portal for commercial estates.',
        agency: 'Sindh Revenue Board & Board of Revenue Sindh',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Expand formal AIT filer base without burdening subsistence farmers.',
      },
      {
        action: 'Earmark 40% of incremental AIT collections for tail-end canal lining and flood-gate maintenance.',
        agency: 'Sindh Irrigation Department',
        horizon: PolicyHorizon.Medium,
        expectedOutcome: 'Improve water-use efficiency and measurable tail-end farm yields.',
      },
    ],
    sources: [
      'Sindh Revenue Board (SRB) — Digital Agricultural Income Tax Onboarding Release (2026).',
      'Pakistan Bureau of Statistics (PBS) — Provincial Agriculture & Crop Area Estimates.',
      'Government of Sindh — Finance Department Budget Strategy Paper FY2025–26.',
    ],
    updatedAt: '2026-10-29T14:20:00Z',
  },
  {
    id: 'pub-003',
    refCode: 'SEPRI-PB-2026-03',
    title: 'Karachi’s Services Export Frontier: Unlocking USD 6B in Digital & Fintech Revenue',
    subtitle:
      'Regulatory predictability, banking rails, and urban mobility reforms to turn Pakistan’s financial capital into a regional tech hub.',
    type: PublicationType.PolicyBrief,
    topic: 'Digital Economy & Trade',
    region: RegionFocus.KarachiMetro,
    author: 'Sana Qureshi',
    authorRole: 'Fellow, Trade & Technology',
    publishedDate: '2026-09-14',
    readTimeMinutes: 8,
    status: PublicationStatus.Published,
    coverImage: TECH_IMAGE,
    coverCaption:
      'Fig. 3 — Karachi’s financial corridor houses commercial bank headquarters, capital markets, and a dense engineering workforce.',
    summary:
      'As Pakistan’s IT and IT-enabled services exports surpass the USD 4 billion threshold nationally, Karachi holds Pakistan’s deepest pool of banking, compliance, and enterprise software talent. Removing friction in FX retention accounts, mass-transit commuting, and municipal permits is the fastest route to doubling services exports.',
    keyTakeaways: [
      'Digital services exports carry minimal imported energy intensity per dollar earned compared with heavy manufacturing.',
      'Expanding electric bus feeder lines into business corridors cuts commuting time and boosts female labor-force participation in tech.',
      'Harmonized withholding and provincial sales tax rules across federal and provincial authorities eliminate costly double-filing.',
    ],
    bodyMarkdown: `Pakistan's services trade balance has emerged as one of the economy's most resilient engines. With national IT and IT-enabled services exports accelerating past USD 4 billion annually, Karachi's existing institutional base along I.I. Chundrigar Road, Clifton, and Shahrah-e-Faisal gives Sindh a decisive comparative advantage in **fintech, enterprise cloud engineering, and BPO operations**.

## Bottlenecks Beyond Bandwidth

- **Urban Commute Penalty:** Employees lose up to 2.5 hours daily in peak-hour congestion, disproportionately reducing female retention in high-skill roles.
- **Cross-Border Payment Friction:** Unpredictable changes to exporter FX retention rules raise planning costs for global SaaS and consulting contracts.
- **Fragmented Tax Jurisdictions:** Firms billing across provinces face overlapping audits between FBR and provincial revenue authorities.`,
    recommendations: [
      {
        action: 'Guarantee a 5-year statutory policy floor on exporter FX retention accounts for verified IT/ITeS revenues.',
        agency: 'State Bank of Pakistan & Ministry of IT',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Retain higher domestic export proceeds and attract foreign venture capital.',
      },
      {
        action: 'Prioritize dedicated EV bus feeder loops connecting Malir, Gulshan, and Korangi to financial corridors.',
        agency: 'Sindh Mass Transit Authority',
        horizon: PolicyHorizon.Medium,
        expectedOutcome: 'Reduce commute times and raise female participation in formal tech jobs.',
      },
    ],
    sources: [
      'State Bank of Pakistan (SBP) — Services Exports & ICT Receipts Series (FY2024–FY2026).',
      'Sindh Budget Brief FY2025–26 & FY2026–27 — Urban Mass Transit Allocations.',
      'Pakistan Software Export Board (PSEB) — Industry Benchmarking Notes.',
    ],
    updatedAt: '2026-09-14T09:00:00Z',
  },
  {
    id: 'pub-004',
    refCode: 'SEPRI-WP-2026-02',
    title: 'Grid Wheeling and the Jhimpir Corridor: Cutting Industrial Energy Costs in Sindh',
    subtitle:
      'Leveraging Sindh’s renewable wind-solar endowments via competitive open-access power contracts.',
    type: PublicationType.WorkingPaper,
    topic: 'Energy & Climate',
    region: RegionFocus.SindhProvince,
    author: 'Nadeem Laghari',
    authorRole: 'Fellow, Energy & Climate',
    publishedDate: '2026-08-22',
    readTimeMinutes: 11,
    status: PublicationStatus.Published,
    coverImage: WIND_IMAGE,
    coverCaption:
      'Fig. 4 — Utility-scale turbines along Sindh’s Jhimpir wind corridor sit within 120 km of Pakistan’s largest industrial load.',
    summary:
      'Global energy volatility in FY2026 exposed the vulnerability of Pakistan’s imported fuel mix and pushed inflation risks back onto the SBP’s radar. Sindh’s Jhimpir–Gharo wind belt offers an immediate pathway for bilateral industrial green-power wheeling without adding sovereign debt guarantees.',
    keyTakeaways: [
      'Export-oriented manufacturers face mounting carbon border compliance requirements from European buyers.',
      'Transparent wheeling charges enable factories to lock in multi-year domestic tariff stability decoupled from Brent crude spikes.',
      'Co-locating solar arrays inside existing wind substations maximizes transmission utilization without new right-of-way delays.',
    ],
    bodyMarkdown: `Energy pricing remains the single largest controllable drag on Pakistan's industrial competitiveness. When geopolitical shocks push global oil and LNG benchmarks higher—as experienced during 2026—Pakistan simultaneously faces imported inflation, narrower real policy space, and eroding export margins.

## Co-Location and Export Decarbonization

Under emerging European Carbon Border Adjustment Mechanism (CBAM) standards, verified renewable power procurement is rapidly becoming an export prerequisite for textiles, steel, and industrial goods. Allowing hybrid wind-solar co-location at existing Sindh grid substations cuts capex per megawatt and offers verifiable green certificates to exporters.`,
    recommendations: [
      {
        action: 'Fast-track transparent non-discriminatory wheeling tariffs for bilateral wind-solar industrial contracts.',
        agency: 'NEPRA & Sindh Energy Department',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Lower blended electricity costs for export manufacturers in SITE and Korangi.',
      },
      {
        action: 'Approve hybrid solar add-ons inside existing Jhimpir wind farms to flatten daytime generation curves.',
        agency: 'NTDC & Sindh Transmission & Dispatch Co.',
        horizon: PolicyHorizon.Medium,
        expectedOutcome: 'Increase utilization of existing transmission lines by up to 28%.',
      },
    ],
    sources: [
      'World Bank — Pakistan Development Update (Energy Circular Debt & Structural Reforms).',
      'State Bank of Pakistan (SBP) — Monetary Policy Statement Risk Assessment (2026).',
      'NEPRA — State of Industry Report & CTBCM Framework Documents.',
    ],
    updatedAt: '2026-08-22T11:30:00Z',
  },
  {
    id: 'pub-005',
    refCode: 'SEPRI-PB-2026-02',
    title: 'Transit-Oriented Mobility as Industrial Policy in Metropolitan Karachi',
    subtitle:
      'Quantifying productivity dividends from integrated BRT trunk lines, electric feeders, and safe urban commuting.',
    type: PublicationType.PolicyBrief,
    topic: 'Energy & Climate',
    region: RegionFocus.KarachiMetro,
    author: 'Sana Qureshi & Dr. Kamran Memon',
    authorRole: 'Urban & Macroeconomics Desk',
    publishedDate: '2026-07-28',
    readTimeMinutes: 7,
    status: PublicationStatus.Published,
    coverImage: TRANSIT_IMAGE,
    coverCaption:
      'Fig. 5 — High-capacity bus rapid transit stations anchor formal job access along Karachi’s major commercial arterials.',
    summary:
      'In a metropolitan economy of 20.3 million residents, congested commuting functions as a hidden labor tax. Integrating Karachi’s electric bus feeder routes with BRT trunks and commercial rezoning directly expands the effective labor pool available to manufacturing and services firms.',
    keyTakeaways: [
      'Karachi represents 36.6% of Sindh’s total population and drives the core of the province’s formal services tax base.',
      'Integrated fare cards across feeder buses and BRT corridors lower out-of-pocket transit costs for low- and middle-income workers.',
      'Safe, predictable dawn-to-dusk commuter links disproportionately raise female retention in formal workplaces.',
    ],
    bodyMarkdown: `Urban economists consistently observe that a city's productivity depends on its effective labor market size—the share of jobs reachable within a 45-minute commute. Across Karachi, severe arterial congestion fractures that market into isolated zones.

## Investing Beyond Asphalt

Rather than expanding single-occupancy highway lanes, reallocating urban capital spending toward unified BRT corridors, dedicated electric feeder loops, and mixed-use zoning around transit nodes delivers measurable GDP-per-worker returns while curbing urban air pollution.`,
    recommendations: [
      {
        action: 'Deploy unified digital fare integration linking BRT trunks and provincial EV bus feeders.',
        agency: 'Sindh Mass Transit Authority',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Cut transfer penalties and lift daily public-transit ridership across industrial hubs.',
      },
    ],
    sources: [
      'Pakistan Bureau of Statistics (PBS) — 7th Population & Housing Census (2023) Karachi Division.',
      'Government of Sindh — Annual Budget Allocations for Mass Transit (FY2025–26 & FY2026–27).',
    ],
    updatedAt: '2026-07-28T11:00:00Z',
  },
  {
    id: 'pub-006',
    refCode: 'SEPRI-DN-2026-01',
    title: 'Bridging the 34-Point Literacy Divide: District Prioritization in Interior Sindh',
    subtitle:
      'A quantitative review of urban–rural and gender educational disparities from the 2023 Census and PSLM series.',
    type: PublicationType.DataNote,
    topic: 'Energy & Climate',
    region: RegionFocus.InteriorSindh,
    author: 'Dr. Mehwish Abbasi',
    authorRole: 'Senior Research Economist',
    publishedDate: '2026-07-10',
    readTimeMinutes: 6,
    status: PublicationStatus.Published,
    summary:
      'Provincial averages mask stark internal divergence: Sindh’s overall literacy rate stands near 61.8% (age 10+), yet rural areas average roughly 42.2% compared with over 75% in urban centers. Closing the 22.5-point female gender gap requires outcome-linked district grants.',
    keyTakeaways: [
      'Male literacy stands at 72.4% while female literacy trails at 49.9%—constraining rural household productivity and health outcomes.',
      'Non-salary budgets directed toward Grade 1–5 reading interventions yield higher returns than new building construction alone.',
    ],
    bodyMarkdown: `Human capital formation determines whether Sindh's demographic dividend translates into productive growth or persistent informality. Compiled PBS, HIES, and PSLM indicators alongside the 2023 Census highlight two persistent structural fractures:

| Population Segment | Literacy Rate (Age 10+) | Gap vs. Urban Benchmark |
| :--- | :--- | :--- |
| Urban Sindh (Karachi / Hyderabad) | ~76.5% (75%–78% range) | Baseline |
| Sindh Male | 72.4% | -4.1 pp |
| Sindh Overall | 61.8% | -14.7 pp |
| Sindh Female | 49.9% | -26.6 pp |
| Rural Sindh (Interior) | 42.2% | -34.3 pp |

## Shifting from Inputs to Outcomes

Conditional stipends tied to secondary school transition for rural girls—paired with biometric teacher presence and localized early-grade reading kits—offer the highest verified cost-effectiveness.`,
    recommendations: [
      {
        action: 'Launch conditional cash transfers tied to Grade 6–10 attendance for girls in bottom-quartile rural districts.',
        agency: 'Sindh School Education & Literacy Department',
        horizon: PolicyHorizon.Immediate,
        expectedOutcome: 'Narrow the 22.5 percentage-point gender literacy gap over a 5-year cohort.',
      },
    ],
    sources: [
      'Pakistan Bureau of Statistics (PBS) — 7th Population & Housing Census (2023) & PSLM/HIES Series.',
      'Gallup Pakistan — Comparative Provincial Literacy Brief using PBS-PSLM datasets.',
    ],
    updatedAt: '2026-07-10T08:15:00Z',
  },
];

export const INITIAL_POLICIES: PolicyRecommendation[] = [
  {
    id: 'pol-01',
    code: 'POL-01',
    title: 'Karachi Port–Freight Rail Decongestion Corridor',
    pillar: 'Trade & Logistics',
    region: RegionFocus.KarachiMetro,
    horizon: PolicyHorizon.Medium,
    status: PolicyStatus.Proposed,
    leadAgency: 'Ministry of Maritime Affairs & Sindh Transport Dept.',
    problemSummary:
      'Daytime heavy container traffic inside Karachi imposes severe fuel waste, delays export turnarounds, and degrades urban arterial roads.',
    mechanism:
      'Introduce time-slotted port gate telemetry linked with rehabilitated rail spurs and dedicated off-peak freight bypass routing.',
    kpiTarget: '25% reduction in average container dwell & port-exit transit time within 24 months.',
    fiscalNote: 'Structured as a PPP user-fee concession backed by partial provincial viability gap support.',
    linkedPublicationId: 'pub-001',
  },
  {
    id: 'pol-02',
    code: 'POL-02',
    title: 'Digital Agricultural Income Tax (AIT) With Canal Earmarking',
    pillar: 'Public Finance',
    region: RegionFocus.InteriorSindh,
    horizon: PolicyHorizon.Immediate,
    status: PolicyStatus.UnderReview,
    leadAgency: 'Sindh Revenue Board & Board of Revenue',
    problemSummary:
      'Low direct rural taxation narrows provincial fiscal space while tail-end farmers suffer chronic canal water deficits.',
    mechanism:
      'Scale satellite-verified crop mapping through SRB’s digital AIT portal on commercial estates while earmarking 40% of incremental revenue to canal rehabilitation.',
    kpiTarget: 'Double formal commercial AIT filings in 18 months while cutting tail-end seepage losses.',
    fiscalNote: 'Revenue-positive net of digital GIS integration cost within Year 1.',
    linkedPublicationId: 'pub-002',
  },
  {
    id: 'pol-03',
    code: 'POL-03',
    title: '5-Year FX Retention Floor for IT & Fintech Exporters',
    pillar: 'Digital Economy',
    region: RegionFocus.PakistanNational,
    horizon: PolicyHorizon.Immediate,
    status: PolicyStatus.Proposed,
    leadAgency: 'State Bank of Pakistan & Ministry of IT',
    problemSummary:
      'Frequent regulatory revisions to export retention accounts deter global B2B contracts and keep dollar earnings parked offshore.',
    mechanism:
      'Enact a statutory 5-year policy guarantee on exporter FX retention accounts paired with single-window SRB/FBR harmonized tax filing.',
    kpiTarget: 'Expand Pakistan’s annual IT/ITeS exports from ~USD 4B to USD 6B by FY2028.',
    fiscalNote: 'Fiscally neutral; accelerates gross foreign exchange inflow into domestic banks.',
    linkedPublicationId: 'pub-003',
  },
  {
    id: 'pol-04',
    code: 'POL-04',
    title: 'Jhimpir–Gharo Bilateral Green Power Wheeling',
    pillar: 'Energy & Climate',
    region: RegionFocus.SindhProvince,
    horizon: PolicyHorizon.Medium,
    status: PolicyStatus.UnderReview,
    leadAgency: 'NEPRA & Sindh Energy Department',
    problemSummary:
      'High grid tariffs and imported-fuel exposure raise manufacturing costs and jeopardize compliance with EU carbon rules.',
    mechanism:
      'Finalize transparent non-discriminatory wheeling tariffs under CTBCM and authorize solar co-location inside existing wind farms.',
    kpiTarget: '20%–28% higher existing substation utilization and reduced industrial power cost.',
    fiscalNote: 'Private capex funded; eliminates sovereign take-or-pay guarantees on new capacity.',
    linkedPublicationId: 'pub-004',
  },
  {
    id: 'pol-05',
    code: 'POL-05',
    title: 'Rural Girls Secondary Transition Stipend & Reading Grants',
    pillar: 'Human Capital',
    region: RegionFocus.InteriorSindh,
    horizon: PolicyHorizon.Structural,
    status: PolicyStatus.UnderReview,
    leadAgency: 'Sindh School Education & Literacy Dept.',
    problemSummary:
      'Rural Sindh literacy (42.2%) lags urban centers by 34+ percentage points, with female literacy trailing male literacy by 22.5 points.',
    mechanism:
      'Tie district-level non-salary transfers to verified attendance, mobile stipends for Grade 6–10 girls, and early-grade Sindhi/Urdu literacy diagnostics.',
    kpiTarget: 'Lift rural female secondary retention by 15 percentage points across target districts.',
    fiscalNote: 'Repurposed from existing provincial non-salary development allocations.',
    linkedPublicationId: 'pub-006',
  },
  {
    id: 'pol-06',
    code: 'POL-06',
    title: 'EV Bus Feeder Loops & Unified Transit Fare Card',
    pillar: 'Urban Mobility',
    region: RegionFocus.KarachiMetro,
    horizon: PolicyHorizon.Medium,
    status: PolicyStatus.Enacted,
    leadAgency: 'Sindh Mass Transit Authority',
    problemSummary:
      'Long, unsafe peak-hour commutes depress labor productivity and lower formal female employment in Karachi’s services and industrial belts.',
    mechanism:
      'Expand electric bus feeder routes linking Korangi, Malir, and Gulshan directly to BRT trunk lines and I.I. Chundrigar Road.',
    kpiTarget: 'Cut average peak commute by 30 minutes along priority commuter corridors.',
    fiscalNote: 'Funded under FY2025–26 and FY2026–27 Sindh transport budget lines.',
    linkedPublicationId: 'pub-005',
  },
  {
    id: 'pol-07',
    code: 'POL-07',
    title: 'Performance-Linked Municipal Property Tax Cadastre',
    pillar: 'Public Finance',
    region: RegionFocus.KarachiMetro,
    horizon: PolicyHorizon.Structural,
    status: PolicyStatus.Proposed,
    leadAgency: 'Sindh Finance & Local Government Depts.',
    problemSummary:
      'Over 60% of Sindh’s budget depends on federal NFC transfers while metropolitan cities lack buoyant local property-tax bases.',
    mechanism:
      'Digitize GIS-tagged commercial and residential property valuations with automatic inflation indexing and formula-linked matching grants.',
    kpiTarget: 'Raise municipal own-source tax share to finance core sanitation and road maintenance.',
    fiscalNote: 'Self-financing through incremental local property tax collection over 3 years.',
    linkedPublicationId: 'pub-001',
  },
];

export const INITIAL_STORE: InstituteStore = {
  publications: INITIAL_PUBLICATIONS,
  policies: INITIAL_POLICIES,
  events: INITIAL_EVENTS,
  macroSeries: INITIAL_MACRO_SERIES,
  srbSeries: INITIAL_SRB_SERIES,
  rsvpedEventIds: [],
  subscribedEmails: [],
  lastUpdated: '2026-12-30T00:00:00Z',
};
