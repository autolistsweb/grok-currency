/** Currency pairs. The pattern, not the market, decides the trade. */
export const PAIRS = [
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCHF",
  "AUDUSD",
  "USDCAD",
  "NZDUSD",
  "EURGBP",
  "EURJPY",
  "GBPJPY",
] as const;

export type Pair = (typeof PAIRS)[number];

/** The chart the desk opens on. Any pair uses the same spiders. */
export const BOOK: Pair = "EURUSD";
