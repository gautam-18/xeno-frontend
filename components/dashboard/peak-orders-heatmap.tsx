"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const generateHeatmapData = () => {
  const data: Record<string, number[]> = {}
  days.forEach((day) => {
    data[day] = Array.from({ length: 24 }, () => Math.floor(Math.random() * 100))
  })
  return data
}

export function PeakOrdersHeatmap() {
  const data = generateHeatmapData()

  const getColor = (value: number) => {
    if (value < 20) return "bg-slate-800"
    if (value < 40) return "bg-blue-900"
    if (value < 60) return "bg-blue-700"
    if (value < 80) return "bg-blue-500"
    return "bg-blue-400"
  }

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Peak Order Hours (Heatmap)</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="space-y-4">
          {/* Legend */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Low</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded ${
                    i === 0
                      ? "bg-slate-800"
                      : i === 1
                        ? "bg-blue-900"
                        : i === 2
                          ? "bg-blue-700"
                          : i === 3
                            ? "bg-blue-500"
                            : "bg-blue-400"
                  }`}
                />
              ))}
            </div>
            <span className="text-slate-400">High</span>
          </div>

          {/* Heatmap */}
          <div className="inline-block border border-slate-700 rounded-lg overflow-hidden">
            {/* Header with hours */}
            <div className="flex">
              <div className="w-12 h-8" />
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="w-8 h-8 flex items-center justify-center text-xs text-slate-400 border-r border-b border-slate-800"
                >
                  {hour.split(":")[0]}
                </div>
              ))}
            </div>

            {/* Heatmap rows */}
            {days.map((day) => (
              <div key={day} className="flex">
                <div className="w-12 h-8 flex items-center justify-center text-xs font-medium text-slate-300 border-r border-b border-slate-800">
                  {day}
                </div>
                {data[day].map((value, idx) => (
                  <div
                    key={`${day}-${idx}`}
                    className={`w-8 h-8 border border-slate-800 ${getColor(value)} transition-colors`}
                    title={`${day} ${idx}:00 - ${value} orders`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
