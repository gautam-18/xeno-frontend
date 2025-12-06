"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const topCustomersData = [
  { name: "Acme Corp", spend: 45230 },
  { name: "Global Inc", spend: 38450 },
  { name: "Tech Solutions", spend: 32100 },
  { name: "Digital Services", spend: 28900 },
  { name: "Cloud Systems", spend: 24560 },
]

export function TopCustomers() {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Top 5 Customers by Spend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-4">
          {topCustomersData.map((customer) => (
            <div key={customer.name} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">{customer.name}</p>
                <p className="text-xs text-slate-400">{Math.floor(Math.random() * 50) + 5} orders</p>
              </div>
              <p className="text-sm font-semibold text-green-400">${customer.spend.toLocaleString()}</p>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={topCustomersData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
              labelStyle={{ color: "#f1f5f9" }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Bar dataKey="spend" fill="#06b6d4" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
