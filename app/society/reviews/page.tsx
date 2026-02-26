"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"
import ReviewModal from "@/components/review-modal"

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

export default function SocietyReviewsPage() {
  const [user, setUser] = useState<any>(null)
  const [reviews, setReviews] = useState<IReview[]>([])
  const [loading, setLoading] = useState(true)
  const [editReviewModal, setEditReviewModal] = useState<{
    isOpen: boolean
    review?: IReview
  }>({ isOpen: false })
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
    loadReviews(token)
  }, [router])

  const loadReviews = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/society/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data?.status) {
        setReviews(res.data.data.reviews || [])
      }
    } catch (error) {
      console.error("Error loading reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0EBE3]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D] font-medium">Memuat review...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F0EBE3] text-[#1F1D1B]">
      <header className="bg-white border-b border-[#E9E9E9] sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-[#1F1D1B]">Review Terbaru Anda</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review: IReview) => (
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
            <p className="text-[#707B6D] text-lg">Belum ada review.</p>
          </div>
        )}
      </main>

      {/* Edit Review Modal */}
      {editReviewModal.isOpen && editReviewModal.review && (
        <ReviewModal
          isOpen={editReviewModal.isOpen}
          onClose={() => setEditReviewModal({ isOpen: false })}
          kosId={editReviewModal.review.kosId}
          kosName={editReviewModal.review.kos.name}
          onReviewSubmitted={() => {
            loadReviews(Cookies.get("token")!)
            setEditReviewModal({ isOpen: false })
          }}
          editMode={true}
          reviewId={editReviewModal.review.id}
          initialRating={editReviewModal.review.rating}
          initialComment={editReviewModal.review.comment}
        />
      )}
    </div>
  )
}
