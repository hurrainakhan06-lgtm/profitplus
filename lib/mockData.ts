// Deterministic pseudo-random mock data so numbers stay stable between renders.
function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashKey(key: string) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 100000;
  return h + 7;
}

export const MARKETPLACE_META: Record<string, { multiplier: number; label: string; sales: number }> = {
  ebay: { multiplier: 1, label: "eBay", sales: 694.06 },
  shopify: { multiplier: 1.6, label: "Shopify", sales: 1109.42 },
  amazon: { multiplier: 3.4, label: "Amazon", sales: 2358.9 },
  walmart: { multiplier: 0.8, label: "Walmart", sales: 555.2 },
};

export function getKpis(platformKey: string) {
  const meta = MARKETPLACE_META[platformKey] ?? { multiplier: 1, label: platformKey, sales: 700 };
  const rnd = seededRandom(hashKey(platformKey));
  const sales = meta.sales;
  const orders = Math.round(51 * meta.multiplier + rnd() * 4);
  const units = orders + Math.round(rnd() * 6);
  const refundsCount = Math.max(1, Math.round(6 * meta.multiplier * (0.6 + rnd() * 0.6)));
  const refundAmount = -(sales * (0.09 + rnd() * 0.03));
  const promo = Math.round(rnd() * 12);
  const advertising = sales * (0.05 + rnd() * 0.06);
  const cogs = sales * (0.32 + rnd() * 0.06);
  const fees = sales * (0.13 + rnd() * 0.04);
  const netProfit = sales + refundAmount - advertising - cogs - fees - promo;
  const margin = (netProfit / sales) * 100;
  const roi = (netProfit / cogs) * 100;
  return {
    sales,
    orders,
    units,
    refundsCount,
    refundAmount,
    promo,
    advertising,
    cogs,
    fees,
    netProfit,
    margin,
    roi,
  };
}

export function getTrendSeries(platformKey: string, days = 14) {
  const rnd = seededRandom(hashKey(platformKey + "trend"));
  const meta = MARKETPLACE_META[platformKey] ?? { multiplier: 1, label: platformKey, sales: 700 };
  const base = meta.sales * 0.85;
  const data = [];
  const today = new Date(2029, 11, 15);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const wobble = Math.sin(i * 0.7) * base * 0.18 + (rnd() - 0.5) * base * 0.25;
    const sales = Math.max(40, base + wobble);
    const profit = sales * (0.1 + rnd() * 0.12);
    data.push({
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      sales: Math.round(sales * 100) / 100,
      profit: Math.round(profit * 100) / 100,
    });
  }
  return data;
}

const PRODUCT_NAMES = [
  "Wireless Charging Pad",
  "Bamboo Cutting Board Set",
  "Insulated Travel Mug",
  "LED Desk Lamp",
  "Yoga Mat Pro",
  "Compression Packing Cubes",
  "Ceramic Plant Pot Trio",
  "Stainless Steel Water Bottle",
  "Noise Cancelling Earbuds",
  "Adjustable Laptop Stand",
  "Silicone Baking Mat Set",
  "Portable Bluetooth Speaker",
];

export function getProducts(platformKey: string) {
  const rnd = seededRandom(hashKey(platformKey + "products"));
  const meta = MARKETPLACE_META[platformKey] ?? { multiplier: 1, label: platformKey, sales: 700 };
  return PRODUCT_NAMES.map((name, i) => {
    const units = Math.round((3 + rnd() * 40) * meta.multiplier);
    const price = Math.round((8 + rnd() * 62) * 100) / 100;
    const sales = Math.round(units * price * 100) / 100;
    const margin = Math.round((14 + rnd() * 34) * 10) / 10;
    const profit = Math.round(sales * (margin / 100) * 100) / 100;
    const stock = Math.round(rnd() * 240);
    return {
      id: `${platformKey}-sku-${1000 + i}`,
      name,
      sku: `SB-${platformKey.slice(0, 2).toUpperCase()}-${1000 + i}`,
      units,
      sales,
      margin,
      profit,
      stock,
      trend: rnd() > 0.45 ? "up" : "down",
    };
  });
}

const CUSTOMER_FIRST = ["Amara", "Liam", "Sofia", "Noah", "Zara", "Ethan", "Mia", "Omar", "Ivy", "Leo"];
const CUSTOMER_LAST = ["Reed", "Sultan", "Novak", "Chen", "Farooq", "Bailey", "Osei", "Park", "Duval", "Khan"];

export function getOrders(platformKey: string, count = 10) {
  const rnd = seededRandom(hashKey(platformKey + "orders"));
  const meta = MARKETPLACE_META[platformKey] ?? { multiplier: 1, label: platformKey, sales: 700 };
  const statuses = ["Shipped", "Delivered", "Processing", "Refunded"];
  return Array.from({ length: count }).map((_, i) => {
    const total = Math.round((18 + rnd() * 140) * meta.multiplier * 100) / 100;
    const status = statuses[Math.floor(rnd() * statuses.length)];
    const name = `${CUSTOMER_FIRST[Math.floor(rnd() * CUSTOMER_FIRST.length)]} ${
      CUSTOMER_LAST[Math.floor(rnd() * CUSTOMER_LAST.length)]
    }`;
    const day = 15 - Math.floor(rnd() * 13);
    return {
      id: `#${platformKey.slice(0, 2).toUpperCase()}${100234 + i}`,
      customer: name,
      date: `Dec ${Math.max(1, day)}, 2029`,
      total,
      status,
      items: 1 + Math.floor(rnd() * 4),
    };
  });
}

export function getShippingCosts(platformKey: string) {
  const rnd = seededRandom(hashKey(platformKey + "ship"));
  const carriers = ["Standard Parcel", "Expedited", "Freight / LTL", "Local Pickup"];
  return carriers.map((c) => {
    const avgCost = Math.round((3.2 + rnd() * 14) * 100) / 100;
    const shipments = Math.round(20 + rnd() * 220);
    return { carrier: c, avgCost, shipments, total: Math.round(avgCost * shipments * 100) / 100 };
  });
}

export function getExpenses(platformKey: string) {
  const rnd = seededRandom(hashKey(platformKey + "expenses"));
  const categories = [
    "Advertising / PPC",
    "Storage Fees",
    "Referral / Platform Fees",
    "Packaging & Labels",
    "Software Subscriptions",
    "Returns Processing",
  ];
  return categories.map((cat) => ({
    category: cat,
    amount: Math.round((25 + rnd() * 420) * 100) / 100,
    changePct: Math.round((rnd() - 0.5) * 40 * 10) / 10,
  }));
}

export function getLtv(platformKey: string) {
  const rnd = seededRandom(hashKey(platformKey + "ltv"));
  const cohorts = ["Jan '29", "Apr '29", "Jul '29", "Oct '29", "Dec '29"];
  return cohorts.map((c) => ({
    cohort: c,
    customers: Math.round(120 + rnd() * 900),
    avgOrders: Math.round((1.2 + rnd() * 2.4) * 10) / 10,
    ltv: Math.round((38 + rnd() * 160) * 100) / 100,
  }));
}

export function getReports(platformKey: string) {
  const rnd = seededRandom(hashKey(platformKey + "reports"));
  const names = [
    "Monthly P&L Summary",
    "Inventory Valuation",
    "Refund & Returns Detail",
    "Advertising Spend Breakdown",
    "Tax Remittance Report",
  ];
  return names.map((n) => ({
    name: n,
    period: "Nov 2029",
    size: `${(0.4 + rnd() * 3.4).toFixed(1)} MB`,
    generated: "Dec 1, 2029",
  }));
}
