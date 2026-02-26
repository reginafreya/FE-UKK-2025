"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { getCookies } from "@/lib/server-cookie"
import { BASE_IMAGE_KOS } from "@/global"
import type { IKos } from "@/app/types"

interface KosCardProps {
  kos: IKos
}

export function KosCard({ kos }: KosCardProps) {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getCookies("token")
      setIsLoggedIn(!!token)
    }
    checkAuth()
  }, [])

  const handlePesan = () => {
    if (!isLoggedIn) {
      router.push("/login")
    } else {
      // Navigate to booking page or show booking modal
      router.push(`/pesan/${kos.id}`)
    }
  }

  const imageUrl = kos.kosimage?.[0] ? `${BASE_IMAGE_KOS}${kos.kosimage[0].file.replace(/^\/kos_picture\//, "")}` : "/kos.jpg"

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full">
      <div className="relative w-full aspect-video bg-gray-200 overflow-hidden">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={kos.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          priority={false}
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        {/* Header info */}
        <div className="space-y-2 mb-3">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{kos.name}</h3>
          <p className="text-sm text-gray-600 line-clamp-1">{kos.address}</p>
        </div>

        {/* Price */}
        <div className="mb-3">
          <p className="text-lg font-bold text-[#565449]">Rp {kos.pricePerMonth?.toLocaleString("id-ID")}/bulan</p>
        </div>

        {/* Gender info if available */}
        {kos.gender && <p className="text-xs text-gray-500 mb-3 capitalize">Untuk: {kos.gender}</p>}

        {/* Facilities */}
        {kos.kosfacility && kos.kosfacility.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {kos.kosfacility.slice(0, 3).map((facility, idx) => (
              <span key={idx} className="text-xs bg-[#D8CFBC]/20 text-[#565449] rounded-full px-3 py-1">
                {facility.facility}
              </span>
            ))}
            {kos.kosfacility.length > 3 && (
              <span className="text-xs text-gray-500">+{kos.kosfacility.length - 3} lainnya</span>
            )}
          </div>
        )}

        {/* Button */}
        <button
          onClick={handlePesan}
          className="mt-auto w-full bg-[#565449] text-[#FFFBF4] py-2 rounded-lg font-medium hover:bg-[#11120D] transition-colors text-sm"
        >
          {isLoggedIn ? "Pesan Sekarang" : "Login untuk Pesan"}
        </button>
      </div>
    </div>
  )
}
