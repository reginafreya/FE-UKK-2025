"use client"

import { useEffect, useState } from "react"
import { ToastContainer, toast } from "react-toastify"
import { getCookie } from "@/lib/client-cookie"
import { get } from "@/lib/api-brigde"

// TIPE DATA TENANT SESUAI API
interface ITenant {
  kosName: string
  tenant: {
    id: number
    name: string
    email: string
    phone: string
  }
  status: "pending" | "accept" | "reject"
}

export default function UserPage() {
  const [tenants, setTenants] = useState<ITenant[]>([])
  const [filteredTenants, setFilteredTenants] = useState<ITenant[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  // 🔁 Fetch Tenant dari API
  const fetchTenants = async () => {
    try {
      setLoading(true)
      const token = getCookie("token")

      if (!token) {
        toast.error("Token tidak ditemukan. Silakan login kembali.", {
          containerId: "toastUser",
        })
        setLoading(false)
        return
      }

      const { data, error } = (await get(
        "http://localhost:8000/user/my-tenants",
        token
      )) as {
        data?: { status: boolean; data: ITenant[]; message?: string }
        error?: any
      }

      if (error) throw error

      if (data?.status) {
        setTenants(data.data || [])
        setFilteredTenants(data.data || [])
      } else {
        throw new Error(data?.message || "Gagal memuat tenant")
      }
    } catch (err: any) {
      console.error("[v0] Error fetching tenants:", err)
      toast.error(err.message || "Gagal memuat tenant", {
        containerId: "toastUser",
      })
    } finally {
      setLoading(false)
    }
  }

  // 🔄 Auto-refresh tiap 5 detik
  useEffect(() => {
    fetchTenants()
    const interval = setInterval(fetchTenants, 5000)
    return () => clearInterval(interval)
  }, [])

  // 🔍 Filter pencarian berdasarkan nama tenant
  useEffect(() => {
    const filtered = tenants.filter((t) =>
      t.tenant.name.toLowerCase().includes(search.toLowerCase())
    )
    setFilteredTenants(filtered)
  }, [search, tenants])

  // 🌀 Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D]">Memuat data tenant...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] p-6">
      <ToastContainer containerId="toastUser" />

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <div>
            <h1 className="text-3xl font-bold text-[#2E2B22]">Tenant Kos Anda</h1>
            <p className="text-[#707B6D] mt-2">
              Total tenant: <span className="font-bold">{tenants.length}</span>
            </p>
          </div>

          {/* 🔍 Search Bar */}
          <input
            type="text"
            placeholder="Cari nama tenant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-[#C17A6B]/30 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]"
          />
        </div>

        {/* Tenant List */}
        <div className="bg-white rounded-xl shadow-sm border border-[#C17A6B]/10 overflow-hidden">
          {filteredTenants.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-[#707B6D] text-lg">
                Belum ada tenant yang menyewa kos Anda.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#999]/10">
              {filteredTenants.map((t, idx) => (
                <div
                  key={idx}
                  className="p-6 hover:bg-[#F9F7F4] transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Tenant Info */}
                    <div className="flex-1 space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-[#707B6D] mb-1">
                          NAMA TENANT
                        </p>
                        <p className="text-lg font-bold text-[#2E2B22]">
                          {t.tenant.name}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#707B6D] mb-1">
                            EMAIL
                          </p>
                          <p className="text-sm text-[#2E2B22]">{t.tenant.email}</p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-[#707B6D] mb-1">
                            TELEPON
                          </p>
                          <p className="text-sm text-[#2E2B22]">{t.tenant.phone}</p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-[#707B6D] mb-1">
                            KOS
                          </p>
                          <p className="text-sm font-medium text-[#C17A6B]">
                            {t.kosName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-4 py-2 rounded-full text-xs font-bold
                        ${
                          t.status === "accept"
                            ? "bg-green-100 text-green-700"
                            : t.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {t.status === "accept"
                          ? "✓ Disetujui"
                          : t.status === "pending"
                          ? "⏳ Menunggu"
                          : "✗ Ditolak"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
