"use client"

import { useState } from "react"
import axios from "axios"
import { BASE_API_URL } from "@/global"
import Cookies from "js-cookie"
import { toast } from "react-toastify"
import { ButtonPrimary } from "@/components/buttonComponent"

interface ReviewReplyModalProps {
  isOpen: boolean
  onClose: () => void
  reviewId: number
  kosName: string
  userName: string
  comment: string
  rating: number
  existingReply?: string | null
  onReplySubmitted: () => void
}

export default function ReviewReplyModal({
  isOpen,
  onClose,
  reviewId,
  kosName,
  userName,
  comment,
  rating,
  existingReply,
  onReplySubmitted
}: ReviewReplyModalProps) {
  const [reply, setReply] = useState(existingReply || "")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!reply.trim()) {
      toast.error("Balasan tidak boleh kosong")
      return
    }

    setLoading(true)
    try {
      const token = Cookies.get("token")
      await axios.post(
        `${BASE_API_URL}/review/reply/${reviewId}`,
        { reply: reply.trim() },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      toast.success("Balasan berhasil dikirim!")
      onReplySubmitted()
      onClose()
    } catch (error: any) {
      console.error("Error submitting reply:", error)
      toast.error(error.response?.data?.message || "Gagal mengirim balasan")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold text-[#2E2B22] mb-4">Balas Review</h2>

        {/* Review yang akan dibalas */}
        <div className="bg-[#F9F7F4] rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-[#2E2B22]">{userName}</h3>
            <div className="flex items-center gap-1">
              <span className="text-[#C17A6B]">★</span>
              <span className="text-sm font-medium">{rating}</span>
            </div>
          </div>
          <p className="text-sm text-[#707B6D] mb-2">Kos: {kosName}</p>
          <p className="text-[#2E2B22]">{comment}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Reply */}
          <div>
            <label className="block text-sm font-medium text-[#707B6D] mb-2">Balasan Anda</label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Tulis balasan untuk review ini..."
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
              {loading ? "Mengirim..." : "Kirim Balasan"}
            </ButtonPrimary>
          </div>
        </form>
      </div>
    </div>
  )
}
