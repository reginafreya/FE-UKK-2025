"use client"

import { useEffect } from "react"

interface BlogPost {
  id: string
  title: string
  author: string
  date: string
  content: string
}

export default function BlogModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-4 right-4 float-right z-10 bg-[#C17A6B] text-white rounded-lg p-2 hover:bg-[#A8635C] transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="p-8">
          {/* Header */}
          <div className="mb-6 pr-8">
            <p className="text-sm text-[#C17A6B] font-semibold uppercase tracking-wider">{post.date}</p>
            <h1 className="text-3xl font-bold text-[#2E2B22] mt-2">{post.title}</h1>
            <p className="text-[#707B6D] mt-2">
              Oleh <span className="font-semibold">{post.author}</span>
            </p>
          </div>

          {/* Divider */}
          <div className="h-0.5 bg-gradient-to-r from-[#C17A6B] to-transparent mb-6" />

          {/* Body */}
          <div className="prose prose-sm max-w-none text-[#2E2B22]">
            {post.content.split("\n\n").map((paragraph, idx) => (
              <div key={idx} className="mb-4">
                {paragraph.startsWith("##") ? (
                  <h2 className="text-xl font-bold text-[#2E2B22] mt-6 mb-3">{paragraph.replace("##", "").trim()}</h2>
                ) : (
                  <p className="text-[#565449] leading-relaxed">{paragraph}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
