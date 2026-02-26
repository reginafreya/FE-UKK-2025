"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import ReviewReplyModal from "@/components/review-reply-modal"

interface IReview {
  id: number
  comment: string
  rating: number
  reply?: string | null
  createdAt: string
  updatedAt: string
  user: {
    id: number
    name: string
    userPicture?: string
  }
  kos: {
    id: number
    name: string
  }
}

export default function OwnerReviewsPage() {
  const [user, setUser] = useState<any>(null)
  const [reviews, setReviews] = useState<IReview[]>([])
  const [loading, setLoading] = useState(true)
  const [replyModal, setReplyModal] = useState<{
    isOpen: boolean
    review: IReview | null
  }>({
    isOpen: false,
    review: null,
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

    if (role.toLowerCase() !== "owner") {
      router.push("/login")
      return
    }

    setUser({ id, name, role })
    loadReviews(token)
  }, [router])

  const loadReviews = async (token: string) => {
    try {
      const res = await axios.get(`${BASE_API_URL}/review/owner/all`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data?.status) {
        setReviews(res.data.data)
      }
    } catch (error) {
      console.error("Error loading reviews:", error)
      toast.error("Gagal memuat review")
    } finally {
      setLoading(false)
    }
  }

  const handleReplySubmitted = () => {
    const token = Cookies.get("token")
    if (token) {
      loadReviews(token)
    }
  }

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D] font-medium">Memuat review...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="container mx-auto flex h-16 items-center px-6">
          <h1 className="text-xl font-bold text-[#2E2B22]">Kelola Review Kos</h1>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#707B6D]">
            Total Review: <span className="font-bold text-[#2E2B22]">{reviews.length}</span>
          </p>
        </div>

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-[#C17A6B]/10 shadow-sm">
              <p className="text-[#707B6D] text-lg">Belum ada review untuk kos Anda.</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl p-6 border border-[#C17A6B]/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1 space-y-3">
                    {/* Review Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#C17A6B] rounded-full flex items-center justify-center text-white font-bold">
                          {review.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-[#2E2B22]">{review.user.name}</p>
                          <p className="text-xs text-[#707B6D]">
                            Kos: {review.kos.name}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[#C17A6B] text-lg">★</span>
                        <span className="text-sm font-bold text-[#2E2B22]">{review.rating}</span>
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="bg-[#F9F7F4] rounded-lg p-4">
                      <p className="text-[#2E2B22]">{review.comment}</p>
                      <p className="text-xs text-[#707B6D] mt-2">
                        {new Date(review.createdAt).toLocaleDateString("id-ID", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    {/* Reply */}
                    {review.reply && (
                      <div className="bg-[#C17A6B]/10 rounded-lg p-4 border-l-4 border-[#C17A6B]">
                        <p className="text-sm font-semibold text-[#C17A6B] mb-1">Balasan Anda:</p>
                        <p className="text-[#2E2B22]">{review.reply}</p>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="flex flex-col gap-2 mt-4 md:mt-0">
                    <button
                      onClick={() =>
                        setReplyModal({
                          isOpen: true,
                          review: review,
                        })
                      }
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                        review.reply
                          ? "bg-[#707B6D] text-white hover:bg-[#555]"
                          : "bg-[#C17A6B] text-white hover:bg-[#A6655A]"
                      }`}
                    >
                      {review.reply ? "Edit Balasan" : "Balas Review"}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Reply Modal */}
      {replyModal.isOpen && replyModal.review && (
        <ReviewReplyModal
          isOpen={replyModal.isOpen}
          onClose={() => setReplyModal({ isOpen: false, review: null })}
          reviewId={replyModal.review.id}
          kosName={replyModal.review.kos.name}
          userName={replyModal.review.user.name}
          comment={replyModal.review.comment}
          rating={replyModal.review.rating}
          existingReply={replyModal.review.reply}
          onReplySubmitted={handleReplySubmitted}
        />
      )}

      <ToastContainer />
    </div>
  )
}
