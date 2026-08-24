import StatTile from "./StatTile";
import TrendChart from "./TrendChart";
import { Panel, Table, StatusPill, TrendArrow } from "./Panel";
import PlatformBadge from "./PlatformBadge";
import Icon from "./Icon";
import {
  getKpis, getTrendSeries, getProducts, getOrders, getShippingCosts,
  getExpenses, getLtv, getReports, MARKETPLACE_META,
} from "@/lib/mockData";
import { MARKETPLACES } from "@/lib/nav";

const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function MarketplaceView({ platform, section }: { platform: string; section: string }) {
  const meta = MARKETPLACES.find((m) => m.key === platform);
  const label = meta?.label ?? platform;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <PlatformBadge platform={platform} letter={meta?.icon ?? label[0]} />
        <div>
          <h2 className="font-display font-bold text-[20px] leading-tight">{label}</h2>
          <p className="text-[12.5px] text-ink-500 capitalize">{section.replace("-", " ")}</p>
        </div>
      </div>

      {section === "dashboard" && <DashboardSection platform={platform} label={label} />}
      {section === "ltv" && <LtvSection platform={platform} />}
      {section === "products" && <ProductsSection platform={platform} />}
      {section === "shipping" && <ShippingSection platform={platform} />}
      {section === "orders" && <OrdersSection platform={platform} />}
      {section === "expenses" && <ExpensesSection platform={platform} />}
      {section === "reports" && <ReportsSection platform={platform} />}
    </div>
  );
}

function DashboardSection({ platform, label }: { platform: string; label: string }) {
  const k = getKpis(platform);
  const trend = getTrendSeries(platform);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatTile label="Sales" value={k.sales} icon="DollarSign" accent="brand" large />
        <StatTile label="Orders / Units" value={k.orders} prefix="" decimals={0} icon="ShoppingCart" accent="teal" />
        <StatTile label="Refunds" value={k.refundsCount} prefix="" decimals={0} icon="CornerUpLeft" accent="bad" />
        <StatTile
          label="Net Profit"
          value={k.netProfit}
          icon="Sparkles"
          accent={k.netProfit >= 0 ? "good" : "bad"}
          delta={`${k.margin.toFixed(1)}% margin`}
          positive={k.margin >= 0}
          large
        />
      </div>

      <Panel
        title={`${label} · Sales vs Net Profit`}
        action={<span className="text-[12px] text-ink-500">Last 14 days</span>}
        className="animate-fadeUp"
      >
        <TrendChart data={trend} />
      </Panel>

      <div className="grid md:grid-cols-3 gap-4">
        <Panel title="Cost breakdown">
          <ul className="space-y-3 text-[13px]">
            {[
              { label: "COGS", value: k.cogs, color: "bg-brand-500" },
              { label: "Referral / Platform Fees", value: k.fees, color: "bg-teal-500" },
              { label: "Advertising", value: k.advertising, color: "bg-warn" },
              { label: "Promotions", value: k.promo, color: "bg-bad" },
            ].map((row) => (
              <li key={row.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ink-300">
                  <span className={`h-2 w-2 rounded-full ${row.color}`} />
                  {row.label}
                </span>
                <span className="font-mono-data">${fmt(row.value)}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Performance">
          <div className="grid grid-cols-2 gap-4 text-[13px]">
            <div>
              <p className="text-ink-500 mb-1">ROI</p>
              <p className="font-display font-bold text-[20px] text-teal-400">{k.roi.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-ink-500 mb-1">Margin</p>
              <p className="font-display font-bold text-[20px] text-brand-400">{k.margin.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-ink-500 mb-1">Units sold</p>
              <p className="font-display font-bold text-[20px]">{k.units}</p>
            </div>
            <div>
              <p className="text-ink-500 mb-1">Refund amount</p>
              <p className="font-display font-bold text-[20px] text-bad">${fmt(Math.abs(k.refundAmount))}</p>
            </div>
          </div>
        </Panel>
        <Panel title="Quick actions">
          <div className="space-y-2">
            {["Sync latest orders", "Recalculate COGS", "Export P&L", "Set profit alert"].map((a) => (
              <button
                key={a}
                className="focus-ring w-full flex items-center justify-between rounded-lg border border-base-600 bg-base-800/60 px-3 py-2.5 text-[13px] text-ink-300 hover:border-brand-500/50 hover:text-brand-400 transition-colors"
              >
                {a}
                <Icon name="ChevronRight" size={14} />
              </button>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

function ProductsSection({ platform }: { platform: string }) {
  const products = getProducts(platform);
  return (
    <Panel title="Products" action={<span className="text-[12px] text-ink-500">{products.length} SKUs</span>}>
      <Table
        columns={[
          { key: "name", label: "Product" },
          { key: "sku", label: "SKU" },
          { key: "units", label: "Units", align: "right" },
          { key: "sales", label: "Sales", align: "right" },
          { key: "margin", label: "Margin", align: "right" },
          { key: "profit", label: "Profit", align: "right" },
          { key: "stock", label: "Stock", align: "right" },
          { key: "trend", label: "Trend", align: "right" },
        ]}
        rows={products.map((p) => ({
          name: <span className="font-medium text-ink-100">{p.name}</span>,
          sku: <span className="text-ink-500">{p.sku}</span>,
          units: p.units,
          sales: `$${fmt(p.sales)}`,
          margin: `${p.margin}%`,
          profit: <span className="text-good">${fmt(p.profit)}</span>,
          stock: p.stock,
          trend: <TrendArrow trend={p.trend} />,
        }))}
      />
    </Panel>
  );
}

function OrdersSection({ platform }: { platform: string }) {
  const orders = getOrders(platform, 12);
  return (
    <Panel title="Orders" action={<span className="text-[12px] text-ink-500">Last 14 days</span>}>
      <Table
        columns={[
          { key: "id", label: "Order" },
          { key: "customer", label: "Customer" },
          { key: "date", label: "Date" },
          { key: "items", label: "Items", align: "right" },
          { key: "total", label: "Total", align: "right" },
          { key: "status", label: "Status", align: "right" },
        ]}
        rows={orders.map((o) => ({
          id: <span className="font-mono-data text-brand-400">{o.id}</span>,
          customer: o.customer,
          date: o.date,
          items: o.items,
          total: `$${fmt(o.total)}`,
          status: <StatusPill status={o.status} />,
        }))}
      />
    </Panel>
  );
}

function ShippingSection({ platform }: { platform: string }) {
  const rows = getShippingCosts(platform);
  return (
    <Panel title="Shipping Costs" action={<span className="text-[12px] text-ink-500">Current period</span>}>
      <Table
        columns={[
          { key: "carrier", label: "Method" },
          { key: "shipments", label: "Shipments", align: "right" },
          { key: "avgCost", label: "Avg. cost", align: "right" },
          { key: "total", label: "Total cost", align: "right" },
        ]}
        rows={rows.map((r) => ({
          carrier: r.carrier,
          shipments: r.shipments,
          avgCost: `$${fmt(r.avgCost)}`,
          total: `$${fmt(r.total)}`,
        }))}
      />
    </Panel>
  );
}

function ExpensesSection({ platform }: { platform: string }) {
  const rows = getExpenses(platform);
  return (
    <Panel title="Expenses" action={<span className="text-[12px] text-ink-500">Month to date</span>}>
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
  );
}

function LtvSection({ platform }: { platform: string }) {
  const rows = getLtv(platform);
  return (
    <Panel title="Customer Lifetime Value" action={<span className="text-[12px] text-ink-500">By cohort</span>}>
      <Table
        columns={[
          { key: "cohort", label: "Cohort" },
          { key: "customers", label: "Customers", align: "right" },
          { key: "avgOrders", label: "Avg. orders", align: "right" },
          { key: "ltv", label: "LTV", align: "right" },
        ]}
        rows={rows.map((r) => ({
          cohort: r.cohort,
          customers: r.customers,
          avgOrders: r.avgOrders,
          ltv: <span className="text-teal-400 font-medium">${fmt(r.ltv)}</span>,
        }))}
      />
    </Panel>
  );
}

function ReportsSection({ platform }: { platform: string }) {
  const rows = getReports(platform);
  return (
    <Panel title="Reports" action={<span className="text-[12px] text-ink-500">Auto-generated</span>}>
      <Table
        columns={[
          { key: "name", label: "Report" },
          { key: "period", label: "Period" },
          { key: "generated", label: "Generated" },
          { key: "size", label: "Size", align: "right" },
          { key: "action", label: "", align: "right" },
        ]}
        rows={rows.map((r) => ({
          name: <span className="font-medium">{r.name}</span>,
          period: r.period,
          generated: r.generated,
          size: r.size,
          action: (
            <button className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-base-600 px-2.5 py-1 text-[12px] text-brand-400 hover:bg-brand-500/10">
              <Icon name="CloudDownload" size={13} /> Download
            </button>
          ),
        }))}
      />
    </Panel>
  );
}
