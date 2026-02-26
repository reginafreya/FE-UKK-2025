"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"

export default function OwnerDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalKos: 0,
    totalBooking: 0,
    activeBooking: 0,
    completedBooking: 0,
    totalReview: 0,
    averageRating: 0,
    availableRooms: 0,
    occupiedRooms: 0,
  })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = Cookies.get("token")
    const id = Cookies.get("id")
    const name = Cookies.get("name")
    const role = Cookies.get("role")

    if (!token || !id || !name || !role) {
      router.push("/login")
      return
    }

    if (role.toLowerCase() !== "owner") {
      router.push("/login")
      return
    }

    setUser({ id, name, role })
    loadDashboardData(token)
  }, [router])

  const loadDashboardData = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/owner/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const statsData = res.data?.data?.stats
      if (statsData) {
        setStats({
          totalKos: statsData.totalKos || 0,
          totalBooking: statsData.totalBooking || 0,
          activeBooking: statsData.activeBooking || 0,
          completedBooking: statsData.completedBooking || 0,
          totalReview: statsData.totalReview || 0,
          averageRating: statsData.averageRating || 0,
          availableRooms: statsData.availableRooms || 0,
          occupiedRooms: statsData.occupiedRooms || 0,
        })
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D] font-medium">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-[#2E2B22]">Dashboard Pemilik Kos</h1>
          <p className="text-sm text-[#707B6D] mt-1">Selamat datang, {user.name}</p>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto py-8 px-6 space-y-8">
        {/* Primary Stats */}
        <div>
          <h2 className="text-lg font-bold text-[#2E2B22] mb-4">Statistik Kost</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Kost" value={stats.totalKos} bgColor="bg-[#C17A6B]" icon="🏠" />
            <StatCard title="Total Booking" value={stats.totalBooking} bgColor="bg-[#707B6D]" icon="📅" />
            <StatCard title="Booking Aktif" value={stats.activeBooking} bgColor="bg-[#F7B32B]" icon="✓" />
            <StatCard title="Booking Selesai" value={stats.completedBooking} bgColor="bg-[#2E2B22]" icon="✔" />
          </div>
        </div>

        {/* Room Management */}
        <div>
          <h2 className="text-lg font-bold text-[#2E2B22] mb-4">Status Kamar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 border-l-4 border-[#707B6D] shadow-sm">
              <p className="text-[#707B6D] text-sm font-semibold">KAMAR TERSEDIA</p>
              <p className="text-4xl font-bold text-[#707B6D] mt-3">{stats.availableRooms}</p>
              <p className="text-xs text-[#999] mt-2">Siap untuk disewakan</p>
            </div>
            <div className="bg-white rounded-xl p-6 border-l-4 border-[#C17A6B] shadow-sm">
              <p className="text-[#C17A6B] text-sm font-semibold">KAMAR TERISI</p>
              <p className="text-4xl font-bold text-[#C17A6B] mt-3">{stats.occupiedRooms}</p>
              <p className="text-xs text-[#999] mt-2">Sedang disewakan</p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div>
          <h2 className="text-lg font-bold text-[#2E2B22] mb-4">Lainnya</h2>
          <div className="bg-white rounded-xl p-6 border border-[#C17A6B]/10 shadow-sm">
            <div className="flex items-center justify-between py-3 border-b border-[#999]/10">
              <p className="text-[#2E2B22] font-medium">Total Rating & Review</p>
              <p className="text-2xl font-bold text-[#F7B32B]">⭐ {stats.totalReview}</p>
            </div>
            <div className="flex items-center justify-between py-3">
              <p className="text-[#2E2B22] font-medium">Rata-rata Rating</p>
              <p className="text-2xl font-bold text-[#F7B32B]">⭐ {stats.averageRating || 0}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-[#2E2B22] mb-4">Akses Cepat</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/owner/kost"
              className="bg-white rounded-xl p-6 border-2 border-[#C17A6B]/30 hover:border-[#C17A6B] hover:shadow-md transition-all text-center"
            >
              <p className="text-2xl mb-2">🏢</p>
              <p className="font-semibold text-[#2E2B22]">Kelola Kost</p>
              <p className="text-xs text-[#707B6D] mt-1">Edit data dan fasilitas kost</p>
            </a>
            <a
              href="/owner/booking"
              className="bg-white rounded-xl p-6 border-2 border-[#707B6D]/30 hover:border-[#707B6D] hover:shadow-md transition-all text-center"
            >
              <p className="text-2xl mb-2">📋</p>
              <p className="font-semibold text-[#2E2B22]">Manajemen Booking</p>
              <p className="text-xs text-[#707B6D] mt-1">Terima atau tolak booking</p>
            </a>
            <a
              href="/owner/history"
              className="bg-white rounded-xl p-6 border-2 border-[#F7B32B]/30 hover:border-[#F7B32B] hover:shadow-md transition-all text-center"
            >
              <p className="text-2xl mb-2">📊</p>
              <p className="font-semibold text-[#2E2B22]">Riwayat Booking</p>
              <p className="text-xs text-[#707B6D] mt-1">Lihat dan download receipt</p>
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({
  title,
  value,
  bgColor,
  icon,
}: {
  title: string
  value: number
  bgColor: string
  icon: string
}) {
  return (
    <div className={`${bgColor} rounded-xl p-6 shadow-sm text-white`}>
      <p className="text-white/80 text-sm font-semibold">{title}</p>
      <div className="flex items-end justify-between mt-4">
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-3xl opacity-50">{icon}</p>
      </div>
    </div>
  )
}
