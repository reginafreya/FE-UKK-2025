"use client"

import { useState, useEffect, KeyboardEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import axios from "axios"
import Cookies from "js-cookie"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { BASE_API_URL, BASE_IMAGE_KOS } from "@/global"

interface IKos {
  id: number
  name: string
  address: string
  description: string
  pricePerMonth: number
  gender: string
  kosimage: { file: string }[]
  kosfacility: { facility: string }[]
  review: {
    id: number
    comment: string
    rating: number
    user: { name: string; userPicture?: string }
  }[]
  user: { id: number; name: string; phone: string }
}

// Search component
function Search({ url, search }: { url: string; search: string }) {
  const [keyword, setKeyword] = useState<string>(search)
  const router = useRouter()

  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    router.push(`${url}?search=${encodeURIComponent(keyword)}`)
  }

  return (
    <input
      type="text"
      value={keyword}
      onChange={(e) => setKeyword(e.target.value)}
      placeholder="Cari kost..."
      className="text-sm w-full rounded-md p-2 bg-slate-50 border border-secondary focus:border-primary focus:outline-none"
      onKeyUp={handleSearch}
    />
  )
}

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

export default function SocietyExplorePage() {
  const [user, setUser] = useState<any>(null)
  const [kosList, setKosList] = useState<IKos[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedGender, setSelectedGender] = useState<string>("all")
  const [acceptedKosIds, setAcceptedKosIds] = useState<Set<number>>(new Set())
  const [selectedKos, setSelectedKos] = useState<IKos | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const keyword = searchParams?.get("search") || ""

  useEffect(() => {
    const token = Cookies.get("token")
    const id = Cookies.get("id")
    const name = Cookies.get("name")
    const role = Cookies.get("role")

    if (!token || !id || !name || !role || role.toLowerCase() !== "society") {
      router.push("/login")
      return
    }

    setUser({ id, name, role })
    loadAcceptedKosIds(token)
    loadKosList(token)
  }, [router, keyword])

  const loadAcceptedKosIds = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/dashboard`, { headers: { Authorization: `Bearer ${token}` } })
      if (res.data?.status && res.data.data.currentBookings) {
        setAcceptedKosIds(new Set(res.data.data.currentBookings.map((b:any) => Number(b.kos?.id))))
      }
    } catch (err) { console.error(err) }
  }

  const loadKosList = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/society/dashboard/explore?search=${encodeURIComponent(keyword)}`, { headers: { Authorization: `Bearer ${token}` } })
      if (res.data?.status) setKosList(res.data.data)
    } catch (err) { console.error(err) } 
    finally { setLoading(false) }
  }

  const filteredKos = kosList.filter(k => selectedGender === "all" ? true : k.gender === selectedGender || k.gender === "all")

  if (!user || loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F0EBE3]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
        <p className="text-[#707B6D] font-medium">Memuat daftar kost...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F0EBE3]">
      <header className="bg-white border-b border-[#E9E9E9] sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-4">
            <h1 className="text-2xl font-bold text-[#1F1D1B]">Jelajahi Kost</h1>
            <div className="flex-1 max-w-xs">
              <Search url="/society/dashboard/explore" search={keyword} />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-10">
        <section>
          <label className="text-lg font-semibold text-[#1F1D1B] mr-4">Filter Gender:</label>
          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="px-6 py-3 border border-[#E9E9E9] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#C17A6B] text-[#1F1D1B] font-medium"
          >
            <option value="all">Semua</option>
            <option value="male">Laki-laki</option>
            <option value="female">Perempuan</option>
          </select>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-8 text-[#1F1D1B]">Daftar Kost Tersedia</h2>
          {filteredKos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredKos.map((kos) => (
                <KosCard
                  key={kos.id}
                  kos={kos}
                  canReview={acceptedKosIds.has(Number(kos.id))}
                  onReviewAdded={() => loadKosList(Cookies.get("token") || "")}
                  onBook={() => loadAcceptedKosIds(Cookies.get("token") || "")}
                  onOpenDetail={() => { setSelectedKos(kos); setDetailOpen(true) }}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 text-center border border-[#E9E9E9]">
              <p className="text-[#707B6D] text-lg">Tidak ada kost yang tersedia untuk filter ini.</p>
            </div>
          )}
        </section>
      </main>

      {selectedKos && detailOpen && (
        <KosDetailModal
          kos={selectedKos}
          isOpen={detailOpen}
          onClose={() => setDetailOpen(false)}
          canReview={acceptedKosIds.has(Number(selectedKos.id))}
          onReviewAdded={() => loadKosList(Cookies.get("token") || "")}
          onBook={() => loadAcceptedKosIds(Cookies.get("token") || "")}
        />
      )}

      <ToastContainer />
    </div>
  )
}
