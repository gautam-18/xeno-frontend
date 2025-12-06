"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export function KPICards() {
  const kpis = [
    {
      title: "Total Customers",
      value: "12,485",
      change: "+12.5%",
      isPositive: true,
    },
    {
      title: "Total Orders",
      value: "8,932",
      change: "+8.2%",
      isPositive: true,
    },
    {
      title: "Total Revenue",
      value: "$547,320",
      change: "+23.1%",
      isPositive: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="bg-slate-900 border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">{kpi.title}</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{kpi.value}</div>
            <p className={`text-xs font-medium mt-2 ${kpi.isPositive ? "text-green-500" : "text-red-500"}`}>
              {kpi.change} vs last period
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
