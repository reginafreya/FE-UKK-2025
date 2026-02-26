"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"
import { jsPDF } from "jspdf"
import { toast, ToastContainer } from "react-toastify"
import { ButtonPrimary } from "@/components/buttonComponent"
import ReviewModal from "@/components/review-modal"
import "react-toastify/dist/ReactToastify.css"

interface IBooking {
  id: number
  status: string
  startDate: string
  endDate: string
  kos: {
    id: number
    name: string
    address: string
    pricePerMonth: number
  }
  user: {
    name: string
    email: string
    phone: string
  }
}

export default function SocietyHistoryPage() {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState<IBooking[]>([])
  const [loading, setLoading] = useState(true)
  const [reviewModal, setReviewModal] = useState<{ isOpen: boolean; kosId: number; kosName: string }>({
    isOpen: false,
    kosId: 0,
    kosName: "",
  })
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

    if (role.toLowerCase() !== "society") {
      router.push("/login")
      return
    }

    setUser({ id, name, role })
    loadBookings(token)
  }, [router])

  const loadBookings = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/history/user`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      console.log("DEBUG booking data:", res.data.data) // 👀 tambahkan ini dulu

      if (res.data?.status) {
        setBookings(res.data.data)
      }
    } catch (error) {
      console.error("Error loading bookings:", error)
      toast.error("Gagal memuat riwayat booking")
    } finally {
      setLoading(false)
    }
  }

  // ✅ FIX: pakai IBooking, bukan IBookingHistory
    const downloadReceipt = (booking: IBooking) => {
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
    doc.text(`Nama: ${booking.user?.name || user?.name}`, 15, yPos)
    yPos += 6
    doc.text(`Email: ${booking.user?.email || "-"}`, 15, yPos)
    yPos += 6
    doc.text(`Telepon: ${booking.user?.phone || "-"}`, 15, yPos)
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


  if (!user || loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D]">Memuat riwayat booking...</p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="container mx-auto flex h-16 items-center px-6">
          <h1 className="text-xl font-bold text-[#2E2B22]">Riwayat Booking Anda</h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#707B6D]">
            Total Riwayat: <span className="font-bold text-[#2E2B22]">{bookings.length}</span>
          </p>
        </div>

        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-[#C17A6B]/10 shadow-sm">
              <p className="text-[#707B6D] text-lg">Belum ada riwayat booking.</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl p-6 border border-[#C17A6B]/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1 space-y-3">
                    <div>
                      <p className="text-xs text-[#707B6D] font-semibold">NAMA KOS</p>
                      <p className="text-lg font-bold text-[#2E2B22]">{booking.kos.name}</p>
                      <p className="text-sm text-[#707B6D]">{booking.kos.address}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">PERIODE</p>
                        <p className="text-sm text-[#2E2B22]">
                          {new Date(booking.startDate).toLocaleDateString("id-ID")} →{" "}
                          {new Date(booking.endDate).toLocaleDateString("id-ID")}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">HARGA/BULAN</p>
                        <p className="text-sm font-bold text-[#C17A6B]">
                          Rp {booking.kos.pricePerMonth.toLocaleString("id-ID")}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#707B6D] font-semibold">STATUS</p>
                        <span
                          className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                            booking.status === "accept"
                              ? "bg-[#707B6D] text-white"
                              : booking.status === "pending"
                                ? "bg-[#F7B32B] text-white"
                                : "bg-[#E85D5D] text-white"
                          }`}
                        >
                          {booking.status === "accept"
                            ? "✓ Diterima"
                            : booking.status === "pending"
                              ? "⏳ Menunggu"
                              : "✕ Ditolak"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mt-4 md:mt-0">
                    {booking.status === "accept" && (
                      <>
                        <ButtonPrimary onClick={() => downloadReceipt(booking)} className="text-sm">
                          📥 Download Receipt
                        </ButtonPrimary>
                        <button
                          onClick={() =>
                            setReviewModal({ isOpen: true, kosId: booking.kos.id, kosName: booking.kos.name })
                          }
                          className="px-4 py-2 bg-[#C17A6B] text-white rounded-lg hover:bg-[#A6655A] transition-colors text-sm font-medium"
                        >
                          ⭐ Beri Review
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Review Modal */}
      <ReviewModal
        isOpen={reviewModal.isOpen}
        onClose={() => setReviewModal({ isOpen: false, kosId: 0, kosName: "" })}
        kosId={reviewModal.kosId}
        kosName={reviewModal.kosName}
        onReviewSubmitted={() => {
          setReviewModal({ isOpen: false, kosId: 0, kosName: "" })
          // Optionally reload bookings or show success message
        }}
      />

      <ToastContainer />
    </div>
  )
}
