"use client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

export default function TrendChart({ data }: { data: { date: string; sales: number; profit: number }[] }) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B7BF6" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#3B7BF6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2ED3BC" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#2ED3BC" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#182339" vertical={false} />
          <XAxis dataKey="date" stroke="#5B667E" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#5B667E" fontSize={11} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            contentStyle={{
              background: "#101A2E",
              border: "1px solid #22304A",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelStyle={{ color: "#C4CEE0" }}
          />
          <Area type="monotone" dataKey="sales" stroke="#5B9BFF" strokeWidth={2} fill="url(#salesGrad)" name="Sales" />
          <Area type="monotone" dataKey="profit" stroke="#2ED3BC" strokeWidth={2} fill="url(#profitGrad)" name="Net profit" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
