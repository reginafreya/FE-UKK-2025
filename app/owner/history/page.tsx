"use client"

import { useEffect, useState } from "react"
import { BASE_API_URL } from "@/global"
import { getCookies } from "@/lib/server-cookie"
import { get } from "@/lib/api-brigde"
import { useRouter } from "next/navigation"
import { jsPDF } from "jspdf"
import { ButtonPrimary } from "@/components/buttonComponent"

interface IBookingHistory {
  id: number
  kosId: number
  userId: number
  startDate: string
  endDate: string
  status: "pending" | "accept" | "reject"
  kos?: {
    name: string
    address: string
    pricePerMonth: number
  }
  user?: {
    name: string
    email: string
    phone: string
  }
}

export default function HistoryPage() {
  const router = useRouter()
  const [history, setHistory] = useState<IBookingHistory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [filterType, setFilterType] = useState<"all" | "date" | "month">("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")

  useEffect(() => {
    fetchHistory()
  }, [filterType, startDate, endDate, month, year])

  const fetchHistory = async () => {
    try {
      const token = await getCookies("token")
      if (!token) {
        router.push("/login")
        return
      }

      let endpoint = `${BASE_API_URL}/history/owner`

      // Add query parameters based on filter type
      const params = new URLSearchParams()

      if (filterType === "date" && startDate && endDate) {
        params.append("startDate", startDate)
        params.append("endDate", endDate)
      } else if (filterType === "month" && month && year) {
        params.append("month", month)
        params.append("year", year)
      }

      if (params.toString()) {
        endpoint += `?${params.toString()}`
      }

      const res = await get(endpoint, token)
      if (!res?.data?.data) throw new Error("Data kosong atau tidak valid")

      setHistory(res.data.data)
    } catch (err: any) {
      console.error("Gagal memuat history:", err)
      setError("Gagal memuat history. Pastikan server backend berjalan.")
    } finally {
      setLoading(false)
    }
  }

  const downloadReceipt = (booking: IBookingHistory) => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()

    // Header background
    doc.setFillColor(193, 122, 107) // Salmon Pink
    doc.rect(0, 0, pageWidth, 40, "F")

    // Title
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.text("BUKTI BOOKING KOS", pageWidth / 2, 18, { align: "center" })

    doc.setFontSize(10)
    doc.text("Kostera - Platform Kos Terpercaya", pageWidth / 2, 28, { align: "center" })

    doc.setTextColor(0, 0, 0)
    let yPos = 50

    // Booking ID & Status
    doc.setFontSize(11)
    doc.setFont("Arial", "bold")
    doc.text(`ID Booking: #${booking.id}`, 15, yPos)
    yPos += 8

    doc.setFontSize(9)
    doc.setFont("Arial", "normal")
    doc.text(`Tanggal: ${new Date().toLocaleDateString("id-ID")}`, 15, yPos)
    yPos += 8

    // Divider
    doc.setDrawColor(193, 122, 107)
    doc.line(15, yPos, pageWidth - 15, yPos)
    yPos += 8

    // Kost Information
    doc.setFont("Arial", "bold")
    doc.setFontSize(11)
    doc.text("INFORMASI KOS", 15, yPos)
    yPos += 6

    doc.setFont("Arial", "normal")
    doc.setFontSize(10)
    doc.text(`Nama Kos: ${booking.kos?.name}`, 15, yPos)
    yPos += 6
    doc.text(`Alamat: ${booking.kos?.address}`, 15, yPos)
    yPos += 8

    // Tenant Information
    doc.setFont("Arial", "bold")
    doc.setFontSize(11)
    doc.text("DATA PENYEWA", 15, yPos)
    yPos += 6

    doc.setFont("Arial", "normal")
    doc.setFontSize(10)
    doc.text(`Nama: ${booking.user?.name}`, 15, yPos)
    yPos += 6
    doc.text(`Email: ${booking.user?.email}`, 15, yPos)
    yPos += 6
    doc.text(`Telepon: ${booking.user?.phone}`, 15, yPos)
    yPos += 8

    // Booking Details
    doc.setFont("Arial", "bold")
    doc.setFontSize(11)
    doc.text("DETAIL BOOKING", 15, yPos)
    yPos += 6

    doc.setFont("Arial", "normal")
    doc.setFontSize(10)
    doc.text(`Check-in: ${new Date(booking.startDate).toLocaleDateString("id-ID")}`, 15, yPos)
    yPos += 6
    doc.text(`Check-out: ${new Date(booking.endDate).toLocaleDateString("id-ID")}`, 15, yPos)
    yPos += 8

    // Calculate days
    const startDate = new Date(booking.startDate)
    const endDate = new Date(booking.endDate)
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

    // Payment Information Table
    doc.setFillColor(240, 235, 227) // Soft Sandstone
    doc.rect(15, yPos, pageWidth - 30, 6, "F")

    doc.setFont("Arial", "bold")
    doc.setFontSize(10)
    doc.text("RINCIAN PEMBAYARAN", 15, yPos + 4)
    yPos += 8

    doc.setFont("Arial", "normal")
    doc.setFontSize(10)
    doc.text(`Harga per Bulan: Rp ${booking.kos?.pricePerMonth?.toLocaleString("id-ID")}`, 20, yPos)
    yPos += 6
    doc.text(`Durasi: ${days} hari`, 20, yPos)
    yPos += 6

    const totalPrice = (booking.kos?.pricePerMonth || 0) * (days / 30)
    doc.setFont("Arial", "bold")
    doc.setFontSize(11)
    doc.setTextColor(193, 122, 107) // Salmon Pink
    doc.text(`Total: Rp ${totalPrice.toLocaleString("id-ID", { minimumFractionDigits: 0 })}`, 20, yPos)

    yPos += 12

    // Status
    doc.setTextColor(0, 0, 0)
    doc.setFont("Arial", "bold")
    doc.setFontSize(10)
    const statusText =
      booking.status === "accept" ? "✓ DITERIMA" : booking.status === "pending" ? "⏳ MENUNGGU" : "✕ DITOLAK"
    doc.text(`Status: ${statusText}`, 15, yPos)

    // Footer
    doc.setFontSize(8)
    doc.setTextColor(100, 100, 100)
    doc.text("Dokumen ini adalah bukti resmi booking Kos di Kostera", pageWidth / 2, pageHeight - 10, {
      align: "center",
    })

    doc.save(`receipt-booking-${booking.id}.pdf`)
  }

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D]">Memuat riwayat booking...</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9F7F4]">
        <div className="text-center">
          <p className="text-red-600 font-medium">{error}</p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="container mx-auto flex h-16 items-center px-6">
          <h1 className="text-xl font-bold text-[#2E2B22]">Riwayat Booking Kos</h1>
        </div>
      </header>

      {/* Filter Section */}
      <div className="bg-white border-b border-[#C17A6B]/10 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-[#2E2B22]">Filter:</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as "all" | "date" | "month")}
                className="px-3 py-2 border border-[#C17A6B]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]/50"
              >
                <option value="all">Semua</option>
                <option value="date">Berdasarkan Tanggal</option>
                <option value="month">Berdasarkan Bulan</option>
              </select>
            </div>

            {filterType === "date" && (
              <div className="flex gap-2">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="px-3 py-2 border border-[#C17A6B]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]/50"
                  placeholder="Tanggal Mulai"
                />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="px-3 py-2 border border-[#C17A6B]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]/50"
                  placeholder="Tanggal Akhir"
                />
              </div>
            )}

            {filterType === "month" && (
              <div className="flex gap-2">
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="px-3 py-2 border border-[#C17A6B]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]/50"
                >
                  <option value="">Pilih Bulan</option>
                  <option value="1">Januari</option>
                  <option value="2">Februari</option>
                  <option value="3">Maret</option>
                  <option value="4">April</option>
                  <option value="5">Mei</option>
                  <option value="6">Juni</option>
                  <option value="7">Juli</option>
                  <option value="8">Agustus</option>
                  <option value="9">September</option>
                  <option value="10">Oktober</option>
                  <option value="11">November</option>
                  <option value="12">Desember</option>
                </select>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="Tahun"
                  className="px-3 py-2 border border-[#C17A6B]/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C17A6B]/50 w-24"
                  min="2020"
                  max="2030"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#707B6D]">
            Total Riwayat: <span className="font-bold text-[#2E2B22]">{history.length}</span>
          </p>
        </div>

        <div className="space-y-4">
          {history.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-[#C17A6B]/10 shadow-sm">
              <p className="text-[#707B6D] text-lg">Belum ada riwayat booking.</p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-6 border border-[#C17A6B]/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1 space-y-3">
                    <div>
                      <p className="text-xs text-[#707B6D] font-semibold">NAMA KOS</p>
                      <p className="text-lg font-bold text-[#2E2B22]">{item.kos?.name}</p>
                      <p className="text-sm text-[#707B6D]">{item.kos?.address}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">PENYEWA</p>
                        <p className="text-sm font-medium text-[#2E2B22]">{item.user?.name}</p>
                        <p className="text-xs text-[#707B6D]">{item.user?.email}</p>
                      </div>

                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">PERIODE</p>
                        <p className="text-sm text-[#2E2B22]">
                          {new Date(item.startDate).toLocaleDateString("id-ID")} →{" "}
                          {new Date(item.endDate).toLocaleDateString("id-ID")}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">HARGA/BULAN</p>
                        <p className="text-sm font-bold text-[#C17A6B]">
                          Rp {item.kos?.pricePerMonth?.toLocaleString("id-ID")}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-[#707B6D] font-semibold">STATUS</p>
                      <span
                        className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                          item.status === "accept"
                            ? "bg-[#707B6D] text-white"
                            : item.status === "pending"
                              ? "bg-[#F7B32B] text-white"
                              : "bg-[#E85D5D] text-white"
                        }`}
                      >
                        {item.status === "accept"
                          ? "✓ Diterima"
                          : item.status === "pending"
                            ? "⏳ Menunggu"
                            : "✕ Ditolak"}
                      </span>
                    </div>
                  </div>

                  <ButtonPrimary onClick={() => downloadReceipt(item)} className="mt-4 md:mt-0">
                    📥 Download Receipt
                  </ButtonPrimary>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
