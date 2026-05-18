export type Kse30Constituent = {
  symbol: string;
  company: string;
  sector: string;
};

export const kse30Constituents: Kse30Constituent[] = [
  { symbol: "AIRLINK", company: "Air Link Communication Limited", sector: "Technology hardware & telecom distribution" },
  { symbol: "ATRL", company: "Attock Refinery Limited", sector: "Refinery" },
  { symbol: "BOP", company: "The Bank of Punjab", sector: "Commercial banking" },
  { symbol: "DGKC", company: "D.G. Khan Cement Company Limited", sector: "Cement" },
  { symbol: "EFERT", company: "Engro Fertilizers Limited", sector: "Fertilizer" },
  { symbol: "ENGROH", company: "Engro Holdings Limited", sector: "Conglomerate / holding company" },
  { symbol: "FCCL", company: "Fauji Cement Company Limited", sector: "Cement" },
  { symbol: "FFC", company: "Fauji Fertilizer Company Limited", sector: "Fertilizer" },
  { symbol: "GAL", company: "Ghandhara Automobiles Limited", sector: "Automobiles" },
  { symbol: "GHNI", company: "Ghandhara Industries Limited", sector: "Automobiles" },
  { symbol: "HBL", company: "Habib Bank Limited", sector: "Commercial banking" },
  { symbol: "HUBC", company: "The Hub Power Company Limited", sector: "Power generation" },
  { symbol: "LUCK", company: "Lucky Cement Limited", sector: "Cement" },
  { symbol: "MARI", company: "Mari Energies Limited", sector: "Oil & gas exploration" },
  { symbol: "MCB", company: "MCB Bank Limited", sector: "Commercial banking" },
  { symbol: "MEBL", company: "Meezan Bank Limited", sector: "Islamic banking" },
  { symbol: "MLCF", company: "Maple Leaf Cement Factory Limited", sector: "Cement" },
  { symbol: "NBP", company: "National Bank of Pakistan", sector: "Commercial banking" },
  { symbol: "NRL", company: "National Refinery Limited", sector: "Refinery" },
  { symbol: "OGDC", company: "Oil & Gas Development Company Limited", sector: "Oil & gas exploration" },
  { symbol: "PAEL", company: "Pak Elektron Limited", sector: "Electrical goods" },
  { symbol: "POL", company: "Pakistan Oilfields Limited", sector: "Oil & gas exploration" },
  { symbol: "PPL", company: "Pakistan Petroleum Limited", sector: "Oil & gas exploration" },
  { symbol: "PSO", company: "Pakistan State Oil Company Limited", sector: "Oil & gas marketing" },
  { symbol: "SAZEW", company: "Sazgar Engineering Works Limited", sector: "Automobiles" },
  { symbol: "SEARL", company: "The Searle Company Limited", sector: "Pharmaceuticals" },
  { symbol: "SNGP", company: "Sui Northern Gas Pipelines Limited", sector: "Gas utility" },
  { symbol: "SSGC", company: "Sui Southern Gas Company Limited", sector: "Gas utility" },
  { symbol: "SYS", company: "Systems Limited", sector: "Software & IT services" },
  { symbol: "UBL", company: "United Bank Limited", sector: "Commercial banking" },
];

export const kse30Source = {
  title: "PSX KSE-30 Index Recomposition Notice",
  effectiveDate: "2026-03-16",
  reviewDate: "2025-12-31",
  url: "https://www.psx.com.pk/psx/themes/psx/uploads/Notice-KSE-30-Index-Recomposition-December2025.pdf",
};

export const researchWorkflow = [
  "Refresh the KSE-30 universe from the latest PSX recomposition notice before every quarterly research cycle.",
  "Collect price action, volume, material notices, financial statements, payouts, and sector news for each constituent.",
  "Normalize metrics across valuation, growth, profitability, leverage, liquidity, governance, and technical momentum.",
  "Score each company with transparent evidence links and mark any missing or stale data before drafting conclusions.",
  "Generate concise research notes with catalysts, risks, watchlist triggers, and a neutral disclaimer for human review.",
];

export const agentGuardrails = [
  "Do not present outputs as investment advice or a buy/sell recommendation.",
  "Cite PSX filings, company reports, and reputable news sources for every factual claim.",
  "Flag thin or conflicting data instead of filling gaps with guesses.",
  "Separate facts, calculations, assumptions, and analyst interpretation.",
  "Require human approval before publishing or trading on any generated research.",
];
