import StatTile from "./StatTile";
import TrendChart from "./TrendChart";
import { Panel, Table, StatusPill } from "./Panel";
import Icon from "./Icon";
import { getKpis, getTrendSeries, getProducts, getOrders, getExpenses, getShippingCosts } from "@/lib/mockData";

const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// A curated, distinct layout per (top-level feature, section) pair so every screen feels
// purpose-built rather than a copy-paste, while still pulling from the same mock data engine.
export default function GenericFeaturePage({ top, section }: { top: string; section: string }) {
  const key = `${top}/${section}`;
  switch (key) {
    case "profit/dashboard":
      return <OverviewDashboard title="Cross-Channel Profit Overview" />;
    case "profit/products":
      return <ProductTable title="All Products" />;
    case "profit/shipping":
      return <ShippingTable title="Shipping Costs" />;
    case "profit/indirect-expenses":
      return <ExpensesTable title="Indirect Expenses" />;
    case "profit/variable-expenses":
      return <ExpensesTable title="Variable Expenses" />;
    case "profit/search-terms":
      return <SearchTerms />;
    case "profit/ltv":
      return <LtvOverview />;
    case "profit/cashflow":
      return <Cashflow />;
    case "profit/reports":
      return <ReportsGrid />;

    case "ppc/dashboard":
      return <PpcDashboard />;
    case "ppc/recommendations":
      return <PpcRecommendations />;
    case "ppc/automation-log":
      return <AutomationLog />;
    case "ppc/attribution":
      return <Attribution />;

    case "inventory/planner":
      return <InventoryPlanner />;
    case "inventory/purchase-orders":
      return <PurchaseOrders />;
    case "inventory/reseller-workflow":
      return <ResellerWorkflow />;
    case "inventory/fba-shipments":
      return <FbaShipments />;
    case "inventory/suppliers":
      return <Suppliers />;

    case "autoresponder/campaigns":
      return <Campaigns />;
    case "autoresponder/products":
      return <ProductTable title="Autoresponder Products" />;
    case "autoresponder/orders":
      return <OrdersTable title="Autoresponder Orders" />;

    case "moneyback/lost-damaged":
      return <MoneyBackTable title="Lost & Damaged Inventory" tag="lost" />;
    case "moneyback/returns":
      return <MoneyBackTable title="Returns" tag="returns" />;
    case "moneyback/fba-fee-changes":
      return <MoneyBackTable title="FBA Fee Changes" tag="fees" />;
    case "moneyback/reimbursement-gap":
      return <MoneyBackTable title="Reimbursement Gap" tag="gap" />;

    case "alerts/dashboard":
      return <AlertsDashboard />;
    case "alerts/settings":
      return <AlertsSettings />;

    case "settings/general":
      return <SettingsGeneral />;
    case "settings/users":
      return <SettingsUsers />;
    case "settings/automation":
      return <SettingsAutomation />;
    case "settings/tell-a-friend":
      return <TellAFriend />;
    case "settings/billing":
      return <SettingsBilling />;

    default:
      return <Panel title="Coming soon">This screen is being built.</Panel>;
  }
}

function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 className="font-display font-bold text-[20px]">{title}</h2>
      {subtitle && <p className="text-[12.5px] text-ink-500">{subtitle}</p>}
    </div>
  );
}

function OverviewDashboard({ title }: { title: string }) {
  const platforms = ["ebay", "shopify", "amazon", "walmart"];
  const totals = platforms.map((p) => getKpis(p));
  const sales = totals.reduce((a, t) => a + t.sales, 0);
  const netProfit = totals.reduce((a, t) => a + t.netProfit, 0);
  const orders = totals.reduce((a, t) => a + t.orders, 0);
  const refunds = totals.reduce((a, t) => a + t.refundsCount, 0);
  const trend = getTrendSeries("all-channels");
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle="Aggregated across eBay, Shopify, Amazon & Walmart" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatTile label="Total Sales" value={sales} icon="DollarSign" accent="brand" large />
        <StatTile label="Orders" value={orders} decimals={0} prefix="" icon="ShoppingCart" accent="teal" />
        <StatTile label="Refunds" value={refunds} decimals={0} prefix="" icon="CornerUpLeft" accent="bad" />
        <StatTile label="Net Profit" value={netProfit} icon="Sparkles" accent="good" large />
      </div>
      <Panel title="All-channel Sales vs Net Profit">
        <TrendChart data={trend} />
      </Panel>
      <Panel title="Channel breakdown">
        <Table
          columns={[
            { key: "channel", label: "Channel" },
            { key: "sales", label: "Sales", align: "right" },
            { key: "profit", label: "Net profit", align: "right" },
            { key: "margin", label: "Margin", align: "right" },
          ]}
          rows={platforms.map((p, i) => ({
            channel: p[0].toUpperCase() + p.slice(1),
            sales: `$${fmt(totals[i].sales)}`,
            profit: <span className="text-good">${fmt(totals[i].netProfit)}</span>,
            margin: `${totals[i].margin.toFixed(1)}%`,
          }))}
        />
      </Panel>
    </div>
  );
}

function ProductTable({ title }: { title: string }) {
  const rows = getProducts("ebay").concat(getProducts("amazon").slice(0, 4));
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <Panel title="Products">
        <Table
          columns={[
            { key: "name", label: "Product" },
            { key: "sku", label: "SKU" },
            { key: "units", label: "Units", align: "right" },
            { key: "sales", label: "Sales", align: "right" },
            { key: "profit", label: "Profit", align: "right" },
          ]}
          rows={rows.map((p) => ({
            name: p.name,
            sku: <span className="text-ink-500">{p.sku}</span>,
            units: p.units,
            sales: `$${fmt(p.sales)}`,
            profit: <span className="text-good">${fmt(p.profit)}</span>,
          }))}
        />
      </Panel>
    </div>
  );
}

function OrdersTable({ title }: { title: string }) {
  const rows = getOrders("shopify", 10);
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <Panel title="Orders">
        <Table
          columns={[
            { key: "id", label: "Order" },
            { key: "customer", label: "Customer" },
            { key: "total", label: "Total", align: "right" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={rows.map((o) => ({
            id: <span className="font-mono-data text-brand-400">{o.id}</span>,
            customer: o.customer,
            total: `$${fmt(o.total)}`,
            status: <StatusPill status={o.status} />,
          }))}
        />
      </Panel>
    </div>
  );
}

function ShippingTable({ title }: { title: string }) {
  const rows = getShippingCosts("ebay");
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <Panel title="Shipping cost breakdown">
        <Table
          columns={[
            { key: "carrier", label: "Method" },
            { key: "shipments", label: "Shipments", align: "right" },
            { key: "avgCost", label: "Avg. cost", align: "right" },
            { key: "total", label: "Total", align: "right" },
          ]}
          rows={rows.map((r) => ({
            carrier: r.carrier,
            shipments: r.shipments,
            avgCost: `$${fmt(r.avgCost)}`,
            total: `$${fmt(r.total)}`,
          }))}
        />
      </Panel>
    </div>
  );
}

function ExpensesTable({ title }: { title: string }) {
  const rows = getExpenses("amazon");
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <Panel title={title}>
        <Table
          columns={[
            { key: "category", label: "Category" },
            { key: "amount", label: "Amount", align: "right" },
            { key: "change", label: "vs last month", align: "right" },
          ]}
          rows={rows.map((r) => ({
            category: r.category,
            amount: `$${fmt(r.amount)}`,
            change: (
              <span className={r.changePct >= 0 ? "text-bad" : "text-good"}>
                {r.changePct >= 0 ? "+" : ""}
                {r.changePct}%
              </span>
            ),
          }))}
        />
      </Panel>
    </div>
  );
}

function SearchTerms() {
  const terms = [
    "wireless charger fast", "bamboo cutting board", "insulated mug 20oz", "led desk lamp dimmable",
    "yoga mat non slip", "packing cubes set", "ceramic planter indoor", "steel water bottle 32oz",
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Search Terms" subtitle="Organic & PPC search term performance" />
      <Panel title="Top converting search terms">
        <Table
          columns={[
            { key: "term", label: "Search term" },
            { key: "impressions", label: "Impressions", align: "right" },
            { key: "clicks", label: "Clicks", align: "right" },
            { key: "cvr", label: "CVR", align: "right" },
          ]}
          rows={terms.map((t, i) => ({
            term: t,
            impressions: (1200 + i * 340) % 9000,
            clicks: (80 + i * 23) % 700,
            cvr: `${(4 + (i % 6)).toFixed(1)}%`,
          }))}
        />
      </Panel>
    </div>
  );
}

function LtvOverview() {
  return (
    <div className="space-y-6">
      <PageHeader title="Lifetime Value" subtitle="Customer value across all channels" />
      <Panel title="LTV by acquisition month">
        <TrendChart data={getTrendSeries("ltv-overview")} />
      </Panel>
    </div>
  );
}

function Cashflow() {
  const k = getKpis("ebay");
  return (
    <div className="space-y-6">
      <PageHeader title="Cashflow" subtitle="Projected inflows and outflows" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatTile label="Cash in" value={k.sales * 3.2} icon="ArrowUpRight" accent="good" />
        <StatTile label="Cash out" value={k.cogs * 3.2 + k.fees * 3.2} icon="ArrowDownRight" accent="bad" />
        <StatTile label="Reserve held" value={k.sales * 0.4} icon="CreditCard" accent="warn" />
        <StatTile label="Net position" value={k.netProfit * 3.2} icon="Sparkles" accent="brand" />
      </div>
      <Panel title="30-day projection">
        <TrendChart data={getTrendSeries("cashflow", 30)} />
      </Panel>
    </div>
  );
}

function ReportsGrid() {
  const reports = ["Consolidated P&L", "Tax Summary", "Inventory Snapshot", "Channel Comparison"];
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" />
      <div className="grid md:grid-cols-2 gap-4">
        {reports.map((r) => (
          <Panel key={r} title={r} action={<Icon name="CloudDownload" size={16} className="text-brand-400" />}>
            <p className="text-[13px] text-ink-500">Auto-generated for Nov 2029 · covers all connected channels.</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function PpcDashboard() {
  const trend = getTrendSeries("ppc");
  return (
    <div className="space-y-6">
      <PageHeader title="PPC Dashboard" subtitle="Advertising performance across channels" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatTile label="Ad spend" value={412.55} icon="CreditCard" accent="warn" />
        <StatTile label="ACOS" value={18.4} prefix="" suffix="%" decimals={1} icon="TrendingUp" accent="bad" />
        <StatTile label="ROAS" value={5.4} prefix="" suffix="x" decimals={1} icon="Sparkles" accent="good" />
        <StatTile label="Attributed sales" value={2240.12} icon="DollarSign" accent="brand" />
      </div>
      <Panel title="Ad spend vs attributed sales">
        <TrendChart data={trend} />
      </Panel>
    </div>
  );
}

function PpcRecommendations() {
  const recs = [
    { title: "Lower bid on 'phone case clear'", impact: "Save ~$18/day", type: "Bid" },
    { title: "Add negative keyword 'free'", impact: "Reduce wasted spend", type: "Negative" },
    { title: "Increase budget on top campaign", impact: "+$120 est. sales", type: "Budget" },
    { title: "Pause underperforming ASIN ad group", impact: "Save ~$9/day", type: "Pause" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="PPC Recommendations" />
      <Panel title="Suggested actions">
        <div className="space-y-2">
          {recs.map((r) => (
            <div key={r.title} className="flex items-center justify-between rounded-lg border border-base-600 bg-base-800/50 px-4 py-3">
              <div>
                <p className="text-[13.5px] font-medium">{r.title}</p>
                <p className="text-[12px] text-ink-500">{r.impact}</p>
              </div>
              <span className="text-[11px] rounded-full bg-brand-500/15 text-brand-400 px-2.5 py-1">{r.type}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function AutomationLog() {
  const rows = [
    { time: "09:12", action: "Bid adjusted -12% on 'travel mug'", status: "Applied" },
    { time: "08:47", action: "Negative keyword added: 'cheap'", status: "Applied" },
    { time: "07:30", action: "Budget increased on Prime Day campaign", status: "Applied" },
    { time: "06:05", action: "Paused ad group: low CVR earbuds", status: "Applied" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Automation Log" />
      <Panel title="Recent automated actions">
        <Table
          columns={[
            { key: "time", label: "Time" },
            { key: "action", label: "Action" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={rows.map((r) => ({ time: r.time, action: r.action, status: <StatusPill status="Delivered" /> }))}
        />
      </Panel>
    </div>
  );
}

function Attribution() {
  return (
    <div className="space-y-6">
      <PageHeader title="Amazon Attribution" subtitle="Off-Amazon traffic performance" />
      <Panel title="Attributed campaigns">
        <TrendChart data={getTrendSeries("attribution")} />
      </Panel>
    </div>
  );
}

function InventoryPlanner() {
  const products = getProducts("amazon").slice(0, 8);
  return (
    <div className="space-y-6">
      <PageHeader title="Inventory Planner" subtitle="Forecasted stockout dates & reorder quantities" />
      <Panel title="Reorder forecast">
        <Table
          columns={[
            { key: "name", label: "Product" },
            { key: "stock", label: "In stock", align: "right" },
            { key: "daysLeft", label: "Days of stock left", align: "right" },
            { key: "reorder", label: "Suggested reorder", align: "right" },
          ]}
          rows={products.map((p) => ({
            name: p.name,
            stock: p.stock,
            daysLeft: Math.max(3, Math.round(p.stock / 4)),
            reorder: Math.round(p.units * 2.5),
          }))}
        />
      </Panel>
    </div>
  );
}

function PurchaseOrders() {
  const rows = [
    { id: "PO-2201", supplier: "Guangzhou Home Goods Co.", units: 1200, status: "Processing", eta: "Jan 8, 2030" },
    { id: "PO-2198", supplier: "Nordic Kitchenware Ltd.", units: 480, status: "Shipped", eta: "Dec 22, 2029" },
    { id: "PO-2190", supplier: "Everstock Supply", units: 900, status: "Delivered", eta: "Dec 10, 2029" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Purchase Orders" />
      <Panel title="Open & recent orders">
        <Table
          columns={[
            { key: "id", label: "PO #" },
            { key: "supplier", label: "Supplier" },
            { key: "units", label: "Units", align: "right" },
            { key: "eta", label: "ETA", align: "right" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={rows.map((r) => ({ ...r, units: r.units, status: <StatusPill status={r.status} /> }))}
        />
      </Panel>
    </div>
  );
}

function ResellerWorkflow() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reseller Workflow" subtitle="Source-to-list pipeline" />
      <div className="grid md:grid-cols-4 gap-4">
        {["Sourced", "Listed", "Sold", "Reimbursed"].map((stage, i) => (
          <Panel key={stage} title={stage}>
            <p className="text-[26px] font-display font-bold text-brand-400">{(24 - i * 5)}</p>
            <p className="text-[12px] text-ink-500">items this week</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function FbaShipments() {
  const rows = [
    { id: "FBA15A2C3", dest: "PHX7", units: 320, status: "Shipped" },
    { id: "FBA15A2C4", dest: "ONT8", units: 180, status: "Processing" },
    { id: "FBA15A2C1", dest: "MDW2", units: 540, status: "Delivered" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="FBA Shipments" />
      <Panel title="Active shipments">
        <Table
          columns={[
            { key: "id", label: "Shipment ID" },
            { key: "dest", label: "Destination FC" },
            { key: "units", label: "Units", align: "right" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={rows.map((r) => ({ ...r, status: <StatusPill status={r.status} /> }))}
        />
      </Panel>
    </div>
  );
}

function Suppliers() {
  const rows = [
    { name: "Guangzhou Home Goods Co.", country: "China", leadTime: "28 days", rating: "4.6" },
    { name: "Nordic Kitchenware Ltd.", country: "Sweden", leadTime: "12 days", rating: "4.9" },
    { name: "Everstock Supply", country: "USA", leadTime: "6 days", rating: "4.3" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Suppliers" />
      <Panel title="Supplier directory">
        <Table
          columns={[
            { key: "name", label: "Supplier" },
            { key: "country", label: "Country" },
            { key: "leadTime", label: "Lead time", align: "right" },
            { key: "rating", label: "Rating", align: "right" },
          ]}
          rows={rows}
        />
      </Panel>
    </div>
  );
}

function Campaigns() {
  const rows = [
    { name: "Post-purchase review request", channel: "Email", sent: 812, opened: "61%" },
    { name: "Abandoned cart reminder", channel: "Email", sent: 344, opened: "48%" },
    { name: "Win-back 60 day", channel: "Email", sent: 220, opened: "39%" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Autoresponder Campaigns" />
      <Panel title="Active campaigns">
        <Table
          columns={[
            { key: "name", label: "Campaign" },
            { key: "channel", label: "Channel" },
            { key: "sent", label: "Sent", align: "right" },
            { key: "opened", label: "Open rate", align: "right" },
          ]}
          rows={rows}
        />
      </Panel>
    </div>
  );
}

function MoneyBackTable({ title, tag }: { title: string; tag: string }) {
  const rows = [
    { id: `${tag}-1021`, product: "Wireless Charging Pad", amount: 24.5, status: "Processing" },
    { id: `${tag}-1019`, product: "LED Desk Lamp", amount: 41.2, status: "Delivered" },
    { id: `${tag}-1015`, product: "Yoga Mat Pro", amount: 18.75, status: "Shipped" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle="Automatically detected reimbursement opportunities" />
      <Panel title="Claims">
        <Table
          columns={[
            { key: "id", label: "Case" },
            { key: "product", label: "Product" },
            { key: "amount", label: "Amount", align: "right" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={rows.map((r) => ({ ...r, amount: `$${fmt(r.amount)}`, status: <StatusPill status={r.status} /> }))}
        />
      </Panel>
    </div>
  );
}

function AlertsDashboard() {
  const alerts = [
    { msg: "Buy Box lost on 'Wireless Charging Pad'", level: "warn", time: "12m ago" },
    { msg: "Negative review received (2★) — 'LED Desk Lamp'", level: "bad", time: "1h ago" },
    { msg: "Listing suppressed: 'Yoga Mat Pro'", level: "bad", time: "3h ago" },
    { msg: "Net profit margin dropped below 15% on eBay", level: "warn", time: "5h ago" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Alerts" subtitle="Real-time issues across your catalog" />
      <Panel title="Recent alerts">
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.msg} className="flex items-center justify-between rounded-lg border border-base-600 bg-base-800/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <Icon name="Bell" size={15} className={a.level === "bad" ? "text-bad" : "text-warn"} />
                <p className="text-[13px]">{a.msg}</p>
              </div>
              <span className="text-[12px] text-ink-500">{a.time}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function AlertsSettings() {
  const toggles = ["Buy Box changes", "Negative reviews", "Listing suppressed", "Margin below threshold", "Stockouts"];
  return (
    <div className="space-y-6">
      <PageHeader title="Alert Settings" />
      <Panel title="Notification preferences">
        <div className="space-y-3">
          {toggles.map((t, i) => (
            <div key={t} className="flex items-center justify-between border-b border-base-800 pb-3 last:border-0">
              <span className="text-[13.5px]">{t}</span>
              <div className={`h-6 w-11 rounded-full p-1 transition-colors ${i % 3 !== 0 ? "bg-brand-500" : "bg-base-600"}`}>
                <div className={`h-4 w-4 rounded-full bg-white transition-transform ${i % 3 !== 0 ? "translate-x-5" : ""}`} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function SettingsGeneral() {
  return (
    <div className="space-y-6">
      <PageHeader title="General Settings" />
      <Panel title="Company profile">
        <div className="grid md:grid-cols-2 gap-4 text-[13px]">
          <div>
            <p className="text-ink-500 mb-1">Company name</p>
            <div className="rounded-lg border border-base-600 bg-base-800/60 px-3 py-2">DreamByte Commerce LLC</div>
          </div>
          <div>
            <p className="text-ink-500 mb-1">Base currency</p>
            <div className="rounded-lg border border-base-600 bg-base-800/60 px-3 py-2">USD ($)</div>
          </div>
          <div>
            <p className="text-ink-500 mb-1">Timezone</p>
            <div className="rounded-lg border border-base-600 bg-base-800/60 px-3 py-2">Asia/Karachi (GMT+5)</div>
          </div>
          <div>
            <p className="text-ink-500 mb-1">Fiscal year start</p>
            <div className="rounded-lg border border-base-600 bg-base-800/60 px-3 py-2">January</div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function SettingsUsers() {
  const rows = [
    { name: "Safeer Ahmed", role: "Owner", email: "safeer@dreambyte.space" },
    { name: "Sami Khan", role: "Admin", email: "sami@dreambyte.space" },
    { name: "Basit Ali", role: "Viewer", email: "basit@dreambyte.space" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Users" />
      <Panel title="Team members" action={<button className="rounded-lg bg-brand-gradient px-3 py-1.5 text-[12px] font-medium text-base-950">Invite user</button>}>
        <Table
          columns={[
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "role", label: "Role", align: "right" },
          ]}
          rows={rows}
        />
      </Panel>
    </div>
  );
}

function SettingsAutomation() {
  return (
    <div className="space-y-6">
      <PageHeader title="Automation" subtitle="Rules that run automatically across your channels" />
      <Panel title="Active rules">
        <Table
          columns={[
            { key: "rule", label: "Rule" },
            { key: "trigger", label: "Trigger" },
            { key: "status", label: "Status", align: "right" },
          ]}
          rows={[
            { rule: "Auto-reprice on Buy Box loss", trigger: "Every 15 min", status: <StatusPill status="Delivered" /> },
            { rule: "Pause ads below 10% margin", trigger: "Daily 6am", status: <StatusPill status="Delivered" /> },
            { rule: "Reorder alert at 14 days stock", trigger: "Daily", status: <StatusPill status="Processing" /> },
          ]}
        />
      </Panel>
    </div>
  );
}

function TellAFriend() {
  return (
    <div className="space-y-6">
      <PageHeader title="Tell a friend" subtitle="Share ProfitPulse and earn a free month" />
      <Panel title="Your referral link">
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-lg border border-base-600 bg-base-800/60 px-3 py-2 text-[13px] font-mono-data text-ink-300">
            app.profitpulse.io/r/safeer-ahmed
          </div>
          <button className="rounded-lg bg-brand-gradient px-4 py-2 text-[13px] font-medium text-base-950">Copy</button>
        </div>
      </Panel>
    </div>
  );
}

function SettingsBilling() {
  return (
    <div className="space-y-6">
      <PageHeader title="Billing" />
      <div className="grid md:grid-cols-3 gap-4">
        <StatTile label="Current plan" value={149} suffix="/mo" icon="CircleDollarSign" accent="brand" />
        <StatTile label="Next invoice" value={149} icon="CreditCard" accent="teal" />
        <StatTile label="Connected channels" value={4} prefix="" decimals={0} icon="Sparkles" accent="good" />
      </div>
      <Panel title="Plan: Professional">
        <p className="text-[13px] text-ink-500">Includes eBay, Shopify, Amazon & Walmart integrations, unlimited alerts, and automation rules.</p>
      </Panel>
    </div>
  );
}
