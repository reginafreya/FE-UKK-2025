"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { BASE_API_URL, BASE_IMAGE_KOS } from "@/global"
import Cookies from "js-cookie"
import ReviewModal from "@/components/review-modal"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

// Modal Detail Kos
function KosDetailModal({
  kos,
  isOpen,
  onClose,
  canReview,
  onReviewAdded,
  onBook,
}: {
  kos: IKos
  isOpen: boolean
  onClose: () => void
  canReview: boolean
  onReviewAdded: () => void
  onBook: () => void
}) {
  const [showReviewInput, setShowReviewInput] = useState(false)
  const [comment, setComment] = useState("")
  const [rating, setRating] = useState(5)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  if (!isOpen) return null

  const handleAddReview = async () => {
    const token = Cookies.get("token")
    if (!token) return toast.error("Token tidak ditemukan")
    try {
      await axios.post(
        `${BASE_API_URL}/review/${kos.id}`,
        { comment, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success("Review berhasil ditambahkan!")
      setShowReviewInput(false)
      setComment("")
      setRating(5)
      onReviewAdded()
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menambahkan review")
    }
  }

const handleBooking = async () => {
  if (!startDate || !endDate) {
    toast.error("Tanggal mulai dan selesai harus diisi!");
    return;
  }

  const token = Cookies.get("token");
  if (!token) return toast.error("Token tidak ditemukan");

  try {
    await axios.post(
      `${BASE_API_URL}/booking/${kos.id}`,
      {
        startDate,
        endDate,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    toast.success("Booking berhasil dibuat!");
    onBook();
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Gagal membuat booking");
  }
};


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{kos.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 font-bold">X</button>
        </div>
        <img
          src={`${BASE_IMAGE_KOS}${kos.kosimage[0]?.file?.replace(/^\/kos_picture\//, "") || "no-image.jpg"}`}
          alt={kos.name}
          className="w-full h-64 object-cover rounded-lg mb-4"
        />
        <p className="mb-2 font-semibold">Alamat:</p>
        <p className="text-sm text-gray-700 mb-4">{kos.address}</p>
        <p className="mb-2 font-semibold">Deskripsi:</p>
        <p className="text-sm text-gray-700 mb-4">{kos.description}</p>

        <p className="mb-2 font-semibold">Fasilitas:</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {kos.kosfacility.map((f, idx) => (
            <span key={idx} className="text-xs bg-[#F0EBE3] text-[#707B6D] px-3 py-1 rounded-full border border-[#E9E9E9]">
              {f.facility}
            </span>
          ))}
        </div>

        <p className="mb-2 font-semibold">Review:</p>
        <div className="max-h-40 overflow-y-auto mb-4">
          {kos.review.length > 0 ? (
            kos.review.map((r) => (
              <div key={r.id} className="mb-2 p-2 border-b border-gray-200">
                <p className="text-sm font-bold">{r.user.name} ★ {r.rating}</p>
                <p className="text-sm">{r.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">Belum ada review</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Start Date:</label>
          <input type="date" className="w-full border rounded p-2 mb-2" value={startDate} onChange={e => setStartDate(e.target.value)} />
          <label className="block mb-1 font-semibold">End Date:</label>
          <input type="date" className="w-full border rounded p-2" value={endDate} onChange={e => setEndDate(e.target.value)} />
        </div>

        <div className="flex gap-2 mb-4">
          <button onClick={handleBooking} className="flex-1 bg-[#707B6D] text-white py-2 rounded-xl hover:bg-[#555] font-semibold">
            Pesan Kost
          </button>
          {canReview && (
            <button onClick={() => setShowReviewInput(!showReviewInput)} className="flex-1 bg-[#C17A6B] text-white py-2 rounded-xl hover:bg-[#A86853] font-semibold">
              Tambah Review
            </button>
          )}
        </div>

        {showReviewInput && (
          <div className="mb-4">
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Tulis komentar..."
              className="w-full border rounded p-2 mb-2"
            />
            <select value={rating} onChange={e => setRating(Number(e.target.value))} className="w-full border rounded p-2 mb-2">
              {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} Bintang</option>)}
            </select>
            <button onClick={handleAddReview} className="w-full bg-[#C17A6B] text-white py-2 rounded-xl hover:bg-[#A86853] font-semibold">
              Kirim Review
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function KosCard({
  kos,
  canReview,
  onReviewAdded,
  onBook,
  onOpenDetail,
}: {
  kos: IKos
  canReview: boolean
  onReviewAdded: () => void
  onBook: () => void
  onOpenDetail: () => void
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-[#E9E9E9] hover:shadow-xl transition-shadow duration-200">
      <img
        src={`${BASE_IMAGE_KOS}${kos.kosimage[0]?.file?.replace(/^\/kos_picture\//, "") || "no-image.jpg"}`}
        alt={kos.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h3 className="font-bold text-lg text-[#1F1D1B] mb-2">{kos.name}</h3>
        <p className="text-sm text-[#707B6D] mb-2">{kos.address}</p>
        <p className="text-lg font-semibold text-[#C17A6B] mb-3">
          Rp {kos.pricePerMonth.toLocaleString("id-ID")}/bulan
        </p>
        <p className="text-xs text-[#707B6D] mb-3">
          Gender: {kos.gender === "all" ? "All" : kos.gender}
        </p>

        <div className="flex justify-between gap-2 mt-2">
          <button onClick={onOpenDetail} className="flex-1 bg-[#F0EBE3] py-2 rounded-xl font-semibold hover:bg-[#E9E9E9]">
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  )
}

interface IBooking {
  id: number
  kosId: number
  userId: number
  startDate: string
  endDate: string
  status: string
  kos: {
    id: number
    name: string
    address: string
    pricePerMonth: number
    gender: string
    kosimage: { file: string }[]
    kosfacility: { facility: string }[]
    user: { name: string; phone: string }
  }
}

interface IReview {
  id: number
  kosId: number
  userId: number
  comment: string
  rating: number
  reply?: string
  createdAt: string
  updatedAt: string
  kos: { name: string }
  user: { name: string; userPicture?: string }
}

interface IKos {
  id: number
  name: string
  address: string
  description: string
  pricePerMonth: number
  gender: string
  kosimage: { file: string }[]
  kosfacility: { facility: string }[]
  review: IReview[]
  user: { name: string; phone: string }
}

export default function SocietyDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [editReviewModal, setEditReviewModal] = useState<{
    isOpen: boolean
    review?: IReview
  }>({ isOpen: false })
  const [selectedKos, setSelectedKos] = useState<IKos | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [acceptedKosIds, setAcceptedKosIds] = useState<Set<number>>(new Set())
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
    loadAcceptedKosIds(token)
    loadDashboardData(token)
  }, [router])

  const loadDashboardData = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/society/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data?.status) {
        setDashboardData(res.data.data)
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadAcceptedKosIds = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/booking/accepted-kos-ids`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data?.status) {
        setAcceptedKosIds(new Set(res.data.data))
      }
    } catch (error) {
      console.error("Error loading accepted kos ids:", error)
    }
  }

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0EBE3]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D] font-medium">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0EBE3]">
        <p className="text-[#707B6D]">Gagal memuat data dashboard.</p>
      </div>
    )
  }

  const { currentBookings, history, favorites, reviews, discover } = dashboardData

  return (
    <div className="min-h-screen bg-[#F0EBE3] text-[#1F1D1B]">
      <header className="bg-white border-b border-[#E9E9E9] sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-[#1F1D1B]">Dashboard</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Current Bookings */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-[#1F1D1B]">Kost yang Sedang Disewa</h2>
          {currentBookings?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentBookings.map((booking: IBooking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl p-6 shadow-md border border-[#E9E9E9] hover:shadow-lg transition-shadow"
                >
                  <img
                    src={`${BASE_IMAGE_KOS}${booking.kos.kosimage[0]?.file?.replace(/^\/kos_picture\//, "") || "no-image.jpg"}`}
                    alt={booking.kos.name}
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                  <h3 className="font-bold text-lg text-[#1F1D1B] mb-2">{booking.kos.name}</h3>
                  <p className="text-sm text-[#707B6D] mb-2">{booking.kos.address}</p>
                  <p className="text-lg font-semibold text-[#C17A6B] mb-3">
                    Rp {booking.kos.pricePerMonth.toLocaleString("id-ID")}/bulan
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#707B6D]">
                      {booking.status === "accept"
                        ? "✓ Aktif"
                        : booking.status === "pending"
                          ? "⏳ Menunggu"
                          : "✗ Ditolak"}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        booking.status === "accept"
                          ? "bg-[#D4F1D4] text-[#2D5A2D]"
                          : booking.status === "pending"
                            ? "bg-[#FFF3CD] text-[#997404]"
                            : "bg-[#F8D7DA] text-[#721C24]"
                      }`}
                    >
                      {booking.status === "accept" ? "Diterima" : booking.status === "pending" ? "Menunggu" : "Ditolak"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 text-center border border-[#E9E9E9]">
              <p className="text-[#707B6D] text-lg">Belum ada kost yang sedang disewa.</p>
            </div>
          )}
        </section>

        {/* Booking History */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-[#1F1D1B]">Riwayat Booking</h2>
          {history?.length > 0 ? (
            <div className="space-y-4">
              {history.slice(0, 5).map((item: IBooking) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-5 shadow-md border border-[#E9E9E9] hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-[#1F1D1B]">{item.kos.name}</h3>
                      <p className="text-sm text-[#707B6D]">{item.kos.address}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === "accept"
                          ? "bg-[#D4F1D4] text-[#2D5A2D]"
                          : item.status === "pending"
                            ? "bg-[#FFF3CD] text-[#997404]"
                            : "bg-[#F8D7DA] text-[#721C24]"
                      }`}
                    >
                      {item.status === "accept" ? "Diterima" : item.status === "pending" ? "Menunggu" : "Ditolak"}
                    </span>
                  </div>
                  <p className="text-xs text-[#707B6D]">
                    {new Date(item.startDate).toLocaleDateString("id-ID")} -{" "}
                    {item.endDate ? new Date(item.endDate).toLocaleDateString("id-ID") : "Sedang berlangsung"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 text-center border border-[#E9E9E9]">
              <p className="text-[#707B6D]">Belum ada riwayat booking.</p>
            </div>
          )}
        </section>

        {/* Favorites */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-[#1F1D1B]">Kost Favorit</h2>
          {favorites?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {favorites.slice(0, 3).map((fav: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 shadow-md border border-[#E9E9E9] text-center hover:shadow-lg transition-shadow"
                >
                  <p className="font-bold text-[#1F1D1B] mb-2">Kos #{fav.kosId}</p>
                  <p className="text-sm text-[#C17A6B] font-semibold">Dibooking {fav._count?.kosId || 0} kali</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 text-center border border-[#E9E9E9]">
              <p className="text-[#707B6D]">Belum ada kost favorit.</p>
            </div>
          )}
        </section>

        {/* Recent Reviews */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-[#1F1D1B]">Review Terbaru Anda</h2>
          {reviews?.length > 0 ? (
            <div className="space-y-4">
              {reviews.slice(0, 5).map((review: IReview) => (
                <div
                  key={review.id}
                  className="bg-white rounded-xl p-5 shadow-md border border-[#E9E9E9] hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-[#1F1D1B]">{review.kos.name}</h3>
                    <span className="text-[#C17A6B] font-bold text-lg">★ {review.rating}</span>
                  </div>
                  <p className="text-sm text-[#707B6D] mb-2">{review.comment}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-[#999]">{new Date(review.createdAt).toLocaleDateString("id-ID")}</p>
                    {!review.reply && (
                      <button
                        onClick={() => {
                          setEditReviewModal({
                            isOpen: true,
                            review: review,
                          })
                        }}
                        className="text-xs px-3 py-1 bg-[#C17A6B] text-white rounded-lg hover:bg-[#A6655A] transition-colors"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8 text-center border border-[#E9E9E9]">
              <p className="text-[#707B6D]">Belum ada review.</p>
            </div>
          )}
        </section>

        {/* Discover */}
        <section>
          <h2 className="text-xl font-bold mb-6 text-[#1F1D1B]">Temukan Kost Baru</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg text-[#1F1D1B] mb-4">Kost Tersedia</h3>
              {discover?.available?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {discover.available.map((kos: IKos) => (
                    <KosCard
                      key={kos.id}
                      kos={kos}
                      canReview={acceptedKosIds.has(Number(kos.id))}
                      onReviewAdded={() => loadDashboardData(Cookies.get("token") || "")}
                      onBook={() => loadAcceptedKosIds(Cookies.get("token") || "")}
                      onOpenDetail={() => { setSelectedKos(kos); setDetailOpen(true) }}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-[#707B6D]">Tidak ada kost tersedia.</p>
              )}
            </div>

            <div>
              <h3 className="font-bold text-lg text-[#1F1D1B] mb-4">Rekomendasi Kost</h3>
              {discover?.recommended?.length > 0 ? (
                <div className="space-y-4">
                  {discover.recommended.slice(0, 3).map((kos: IKos) => (
                    <div
                      key={kos.id}
                      className="bg-white rounded-xl p-4 shadow-md border border-[#E9E9E9] hover:shadow-lg transition-shadow"
                    >
                      <img
                        src={`${BASE_IMAGE_KOS}${kos.kosimage[0]?.file?.replace(/^\/kos_picture\//, "") || "no-image.jpg"}`}
                        alt={kos.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h4 className="font-bold text-[#1F1D1B]">{kos.name}</h4>
                      <p className="text-sm text-[#707B6D]">{kos.address}</p>
                      <p className="text-lg font-semibold text-[#C17A6B] mt-2">
                        Rp {kos.pricePerMonth.toLocaleString("id-ID")}/bulan
                      </p>
                      <p className="text-xs text-[#999] mt-1">
                        ★{" "}
                        {kos.review.length > 0
                          ? (kos.review.reduce((sum, r) => sum + r.rating, 0) / kos.review.length).toFixed(1)
                          : "N/A"}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#707B6D]">Tidak ada rekomendasi.</p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Edit Review Modal */}
      {editReviewModal.isOpen && editReviewModal.review && (
        <ReviewModal
          isOpen={editReviewModal.isOpen}
          onClose={() => setEditReviewModal({ isOpen: false })}
          kosId={editReviewModal.review.kosId}
          kosName={editReviewModal.review.kos.name}
          onReviewSubmitted={() => {
            loadDashboardData(Cookies.get("token")!)
            setEditReviewModal({ isOpen: false })
          }}
          editMode={true}
          reviewId={editReviewModal.review.id}
          initialRating={editReviewModal.review.rating}
          initialComment={editReviewModal.review.comment}
        />
      )}

      {/* Kos Detail Modal */}
      {selectedKos && detailOpen && (
        <KosDetailModal
          kos={selectedKos}
          isOpen={detailOpen}
          onClose={() => setDetailOpen(false)}
          canReview={acceptedKosIds.has(Number(selectedKos.id))}
          onReviewAdded={() => loadDashboardData(Cookies.get("token") || "")}
          onBook={() => loadAcceptedKosIds(Cookies.get("token") || "")}
        />
      )}

      <ToastContainer />
    </div>
  )
}
