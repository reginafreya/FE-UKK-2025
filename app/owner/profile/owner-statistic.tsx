"use client"

import type React from "react"

import type { IUser } from "@/app/types"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
)

const OwnerStatistics = ({ selectedUser }: { selectedUser: IUser }) => {
  // Mock data - sesuaikan dengan data dari API
  const statisticsData = [
    { month: "Jan", revenue: 2400, reviews: 4 },
    { month: "Feb", revenue: 1398, reviews: 3 },
    { month: "Mar", revenue: 9800, reviews: 2 },
    { month: "Apr", revenue: 3908, reviews: 2 },
    { month: "May", revenue: 4800, reviews: 2 },
    { month: "Jun", revenue: 3800, reviews: 2 },
  ]

  const kosStats = [
    { name: "Total Kos", value: 5, icon: "🏠" },
    { name: "Total Booking", value: 24, icon: "📅" },
    { name: "Rating Rata-rata", value: "4.5", icon: "⭐" },
  ]

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {kosStats.map((stat, index) => (
          <Card key={index}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className="text-4xl">{stat.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Revenue & Reviews Chart */}
      <Card>
        <h3 className="text-lg font-semibold mb-2">Statistik Pendapatan & Review</h3>
        <p className="text-gray-600 text-sm mb-4">Data 6 bulan terakhir</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={statisticsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" name="Pendapatan (Rp)" />
            <Bar yAxisId="right" dataKey="reviews" fill="#10b981" name="Jumlah Review" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}

export default OwnerStatistics
