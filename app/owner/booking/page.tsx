"use client"

import { useEffect, useState } from "react"
import { get, put } from "@/lib/api-brigde"
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"
import { toast } from "react-toastify"
import { ButtonPrimary, ButtonDanger } from "@/components/buttonComponent"

interface IBooking {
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

export default function OwnerBookingPage() {
  const router = useRouter()
  const [bookings, setBookings] = useState<IBooking[]>([])
  const [loading, setLoading] = useState(true)
  const [notificationCount, setNotificationCount] = useState(0)
  const token = Cookies.get("token")

  const loadBookings = async () => {
    try {
      const res = await get("/booking", token)
      if (res.status) {
        const data = res.data?.data || []
        setBookings(data)
        setNotificationCount(data.filter((b: IBooking) => b.status === "pending").length)
      }
    } catch (error) {
      console.error(error)
      toast.error("Gagal memuat data booking")
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: number, status: "accept" | "reject") => {
    try {
      const res = await put(`/booking/${id}/status`, JSON.stringify({ status }), token)
      if (res.status) {
        toast.success(`Booking berhasil di${status === "accept" ? "terima" : "tolak"}`)
        loadBookings()
      }
    } catch (error) {
      console.error(error)
      toast.error("Gagal update status")
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D]">Memuat data booking...</p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-[#2E2B22]">Manajemen Booking Kos</h1>
            {notificationCount > 0 && (
              <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#C17A6B] text-white text-xs font-bold">
                {notificationCount}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 border border-[#C17A6B]/20 shadow-sm">
            <p className="text-[#707B6D] text-sm font-medium">Total Booking</p>
            <p className="text-3xl font-bold text-[#2E2B22] mt-2">{bookings.length}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[#F7B32B]/20 shadow-sm">
            <p className="text-[#707B6D] text-sm font-medium">Pending</p>
            <p className="text-3xl font-bold text-[#F7B32B] mt-2">
              {bookings.filter((b) => b.status === "pending").length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-[#707B6D]/20 shadow-sm">
            <p className="text-[#707B6D] text-sm font-medium">Diterima</p>
            <p className="text-3xl font-bold text-[#707B6D] mt-2">
              {bookings.filter((b) => b.status === "accept").length}
            </p>
          </div>
        </div>

        {/* Booking List */}
        <div className="bg-white rounded-xl shadow-sm border border-[#C17A6B]/10 p-6">
          <h2 className="text-lg font-bold text-[#2E2B22] mb-6">Daftar Booking Masuk</h2>

          {bookings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#707B6D]">Belum ada booking masuk.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className={`rounded-xl p-5 border-2 transition-all ${
                    booking.status === "pending"
                      ? "border-[#F7B32B]/50 bg-[#F7B32B]/5"
                      : booking.status === "accept"
                        ? "border-[#707B6D]/30 bg-[#707B6D]/5"
                        : "border-[#E85D5D]/30 bg-[#E85D5D]/5"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 space-y-2">
                      <h3 className="font-bold text-[#2E2B22] text-lg">{booking.kos?.name}</h3>
                      <p className="text-sm text-[#707B6D]">{booking.kos?.address}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3 pt-3 border-t border-current/10">
                        <div>
                          <p className="text-xs text-[#707B6D] font-semibold">PENYEWA</p>
                          <p className="text-sm font-medium text-[#2E2B22]">{booking.user?.name}</p>
                          <p className="text-xs text-[#707B6D]">{booking.user?.email}</p>
                          <p className="text-xs text-[#707B6D]">{booking.user?.phone}</p>
                        </div>

                        <div>
                          <p className="text-xs text-[#707B6D] font-semibold">PERIODE & HARGA</p>
                          <p className="text-sm text-[#2E2B22]">
                            {new Date(booking.startDate).toLocaleDateString("id-ID")} -{" "}
                            {new Date(booking.endDate).toLocaleDateString("id-ID")}
                          </p>
                          <p className="text-sm font-bold text-[#C17A6B] mt-1">
                            Rp {booking.kos?.pricePerMonth?.toLocaleString("id-ID")}/bulan
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-current/10">
                        <p className="text-xs font-semibold text-[#707B6D]">STATUS</p>
                        <span
                          className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                            booking.status === "pending"
                              ? "bg-[#F7B32B] text-white"
                              : booking.status === "accept"
                                ? "bg-[#707B6D] text-white"
                                : "bg-[#E85D5D] text-white"
                          }`}
                        >
                          {booking.status === "pending"
                            ? "🔔 Menunggu"
                            : booking.status === "accept"
                              ? "✓ Diterima"
                              : "✕ Ditolak"}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {booking.status === "pending" && (
                      <div className="flex gap-2">
                        <ButtonPrimary onClick={() => updateStatus(booking.id, "accept")} className="whitespace-nowrap">
                          ✓ Terima
                        </ButtonPrimary>
                        <ButtonDanger onClick={() => updateStatus(booking.id, "reject")} className="whitespace-nowrap">
                          ✕ Tolak
                        </ButtonDanger>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
