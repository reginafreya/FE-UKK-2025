"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"
import { toast } from "react-toastify"
import { ButtonPrimary } from "@/components/buttonComponent"

interface ReviewModalProps {
  isOpen: boolean
  onClose: () => void
  kosId: number
  kosName: string
  onReviewSubmitted: () => void
  editMode?: boolean
  reviewId?: number
  initialRating?: number
  initialComment?: string
}

export default function ReviewModal({
  isOpen,
  onClose,
  kosId,
  kosName,
  onReviewSubmitted,
  editMode = false,
  reviewId,
  initialRating = 5,
  initialComment = ""
}: ReviewModalProps) {
  const [rating, setRating] = useState(initialRating)
  const [comment, setComment] = useState(initialComment)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setRating(initialRating)
      setComment(initialComment)
    }
  }, [isOpen, initialRating, initialComment])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) {
      toast.error("Komentar tidak boleh kosong")
      return
    }

    setLoading(true)
    try {
      const token = Cookies.get("token")
      const url = editMode && reviewId
        ? `${BASE_API_URL}/review/${reviewId}`
        : `${BASE_API_URL}/review/${kosId}`
      const method = editMode ? 'put' : 'post'

      await axios[method](
        url,
        { comment: comment.trim(), rating },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      toast.success(editMode ? "Review berhasil diperbarui!" : "Review berhasil dikirim!")
      onReviewSubmitted()
      onClose()
      if (!editMode) {
        setRating(5)
        setComment("")
      }
    } catch (error: any) {
      console.error("Error submitting review:", error)
      toast.error(error.response?.data?.message || (editMode ? "Gagal memperbarui review" : "Gagal mengirim review"))
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-[#2E2B22] mb-4">
          {editMode ? "Edit Review" : "Beri Review"} untuk {kosName}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-[#707B6D] mb-2">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl transition-colors ${
                    star <= rating ? "text-[#C17A6B]" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
            <p className="text-sm text-[#707B6D] mt-1">{rating} bintang</p>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-[#707B6D] mb-2">Komentar</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Bagikan pengalaman Anda..."
              className="w-full p-3 border border-[#C17A6B]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] resize-none"
              rows={4}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-[#707B6D] border border-[#C17A6B]/20 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <ButtonPrimary type="submit" disabled={loading} className="flex-1">
              {loading ? (editMode ? "Memperbarui..." : "Mengirim...") : (editMode ? "Perbarui Review" : "Kirim Review")}
            </ButtonPrimary>
          </div>
        </form>
      </div>
    </div>
  )
}
