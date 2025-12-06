"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const generateRevenueData = (days: number) => {
  let revenue = 10000
  const data = []
  for (let i = 0; i < days; i++) {
    revenue += Math.floor(Math.random() * 2000) - 500
    data.push({
      date: `Day ${i + 1}`,
      revenue: Math.max(revenue, 5000),
    })
  }
  return data
}

interface RevenueChartProps {
  dateRange: string
}

export function RevenueChart({ dateRange }: RevenueChartProps) {
  const days = dateRange === "90" ? 90 : dateRange === "30" ? 30 : 7
  const data = generateRevenueData(days)

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Revenue Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
              labelStyle={{ color: "#f1f5f9" }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Line type="monotone" dataKey="revenue" stroke="#10b981" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
