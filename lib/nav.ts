export type NavChild = { label: string; href: string; icon: string };
export type NavSection = {
  label: string;
  icon: string;
  href?: string;
  color?: string;
  children?: NavChild[];
};

// Shared sub-feature set every marketplace (eBay, Shopify, Amazon, Walmart) gets identically.
export const MARKETPLACE_SUBNAV: { key: string; label: string; icon: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: "LayoutGrid" },
  { key: "ltv", label: "LTV", icon: "Clock" },
  { key: "products", label: "Products", icon: "ClipboardList" },
  { key: "shipping", label: "Shipping Costs", icon: "Truck" },
  { key: "orders", label: "Orders", icon: "ShoppingCart" },
  { key: "expenses", label: "Expenses", icon: "CreditCard" },
  { key: "reports", label: "Reports", icon: "CloudDownload" },
];

export const MARKETPLACES = [
  { key: "ebay", label: "eBay", icon: "e", color: "ebay" },
  { key: "shopify", label: "Shopify", icon: "S", color: "shopify" },
  { key: "amazon", label: "Amazon", icon: "a", color: "amazon" },
  { key: "walmart", label: "Walmart", icon: "W", color: "walmart" },
] as const;

export type MarketplaceKey = (typeof MARKETPLACES)[number]["key"];

export const NAV: NavSection[] = [
  {
    label: "Profit",
    icon: "Monitor",
    children: [
      { label: "Dashboard", href: "/profit/dashboard", icon: "LayoutGrid" },
      { label: "Products", href: "/profit/products", icon: "ClipboardList" },
      { label: "Shipping Costs", href: "/profit/shipping", icon: "Truck" },
      { label: "Indirect Expenses", href: "/profit/indirect-expenses", icon: "CreditCard" },
      { label: "Variable Expenses", href: "/profit/variable-expenses", icon: "PieChart" },
      { label: "Search Terms", href: "/profit/search-terms", icon: "Search" },
      { label: "LTV", href: "/profit/ltv", icon: "Clock" },
      { label: "Cashflow", href: "/profit/cashflow", icon: "DollarSign" },
      { label: "Reports", href: "/profit/reports", icon: "CloudDownload" },
    ],
  },
  {
    label: "PPC",
    icon: "Megaphone",
    children: [
      { label: "Dashboard", href: "/ppc/dashboard", icon: "TrendingUp" },
      { label: "Recommendations", href: "/ppc/recommendations", icon: "Archive" },
      { label: "Automation Log", href: "/ppc/automation-log", icon: "FileText" },
      { label: "Amazon Attribution", href: "/ppc/attribution", icon: "Share2" },
    ],
  },
  {
    label: "Inventory",
    icon: "Archive",
    children: [
      { label: "Planner", href: "/inventory/planner", icon: "FileText" },
      { label: "Purchase Orders", href: "/inventory/purchase-orders", icon: "Edit3" },
      { label: "Reseller Workflow", href: "/inventory/reseller-workflow", icon: "Box" },
      { label: "FBA Shipments", href: "/inventory/fba-shipments", icon: "Truck" },
      { label: "Suppliers", href: "/inventory/suppliers", icon: "Globe" },
    ],
  },
  {
    label: "Autoresponder",
    icon: "Mail",
    children: [
      { label: "Campaigns", href: "/autoresponder/campaigns", icon: "List" },
      { label: "Products", href: "/autoresponder/products", icon: "ClipboardList" },
      { label: "Orders", href: "/autoresponder/orders", icon: "ShoppingCart" },
    ],
  },
  {
    label: "Money Back",
    icon: "RefreshCw",
    children: [
      { label: "Lost & Damaged", href: "/moneyback/lost-damaged", icon: "XSquare" },
      { label: "Returns", href: "/moneyback/returns", icon: "CornerUpLeft" },
      { label: "FBA Fee Changes", href: "/moneyback/fba-fee-changes", icon: "ArrowUpDown" },
      { label: "Reimbursement Gap", href: "/moneyback/reimbursement-gap", icon: "RefreshCcw" },
    ],
  },
  {
    label: "Alerts",
    icon: "Bell",
    children: [
      { label: "Dashboard", href: "/alerts/dashboard", icon: "AlignLeft" },
      { label: "Settings", href: "/alerts/settings", icon: "CheckSquare" },
    ],
  },
  ...MARKETPLACES.map((m) => ({
    label: m.label,
    icon: m.icon,
    color: m.color,
    children: MARKETPLACE_SUBNAV.map((s) => ({
      label: s.label,
      href: `/marketplace/${m.key}/${s.key}`,
      icon: s.icon,
    })),
  })),
  {
    label: "Settings",
    icon: "Settings",
    children: [
      { label: "General", href: "/settings/general", icon: "Sliders" },
      { label: "Users", href: "/settings/users", icon: "Users" },
      { label: "Automation", href: "/settings/automation", icon: "Cloud" },
      { label: "Tell a friend", href: "/settings/tell-a-friend", icon: "UserPlus" },
      { label: "Billing", href: "/settings/billing", icon: "CircleDollarSign" },
    ],
  },
];
