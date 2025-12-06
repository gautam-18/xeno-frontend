"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { KPICards } from "./dashboard/kpi-cards"
import { OrdersChart } from "./dashboard/orders-chart"
import { TopCustomers } from "./dashboard/top-customers"
import { RevenueChart } from "./dashboard/revenue-chart"
import { CustomerAnalytics } from "./dashboard/customer-analytics"
import { PeakOrdersHeatmap } from "./dashboard/peak-orders-heatmap"
import { Menu, X } from "lucide-react"

interface DashboardPageProps {
  userEmail: string
  onLogout: () => void
}

export function DashboardPage({ userEmail, onLogout }: DashboardPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dateRange, setDateRange] = useState("7")

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } md:w-64 bg-slate-900 border-r border-slate-800 transition-all duration-300 overflow-hidden`}
      >
        <div className="p-6">
          <h1 className="text-xl font-bold text-white mb-8">Insights</h1>
          <nav className="space-y-2">
            <NavItem icon="📊" label="Overview" />
            <NavItem icon="📈" label="Analytics" />
            <NavItem icon="👥" label="Customers" />
            <NavItem icon="📦" label="Orders" />
            <NavItem icon="⚙️" label="Settings" />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-slate-900 border-b border-slate-800 p-4 md:p-6 flex items-center justify-between sticky top-0 z-10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-slate-300 hover:text-white">
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-slate-400">Welcome back</p>
              <p className="text-sm font-medium text-white">{userEmail}</p>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
            >
              Logout
            </Button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 md:p-6 space-y-6 max-w-7xl">
          {/* KPI Cards */}
          <section>
            <h3 className="text-lg font-semibold text-white mb-4">Key Metrics</h3>
            <KPICards />
          </section>

          {/* Date Range Filter */}
          <section className="flex gap-2 flex-wrap">
            {["7", "30", "90", "custom"].map((range) => (
              <Button
                key={range}
                onClick={() => setDateRange(range)}
                variant={dateRange === range ? "default" : "outline"}
                className={
                  dateRange === range
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-slate-700 text-slate-300 hover:bg-slate-800"
                }
              >
                Last {range === "custom" ? "Custom" : range} Days
              </Button>
            ))}
          </section>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrdersChart dateRange={dateRange} />
            <RevenueChart dateRange={dateRange} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TopCustomers />
            <CustomerAnalytics />
          </div>

          <div>
            <PeakOrdersHeatmap />
          </div>
        </main>
      </div>
    </div>
  )
}

function NavItem({ icon, label }: { icon: string; label: string }) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  )
}
