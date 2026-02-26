"use client"

import { useEffect, useState } from "react"
import { BASE_API_URL } from "@/global"
import { get } from "@/lib/api-brigde"
import { KosCard } from "./kos-card"
import type { IKos } from "@/app/types"

export function KosListing() {
  const [kosList, setKosList] = useState<IKos[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchKos = async () => {
      try {
        setLoading(true)
        const endpoint = `${BASE_API_URL}/kos/` // or `/kos` depending on backend
        const res = await get(endpoint)

        if (!res?.data?.data) {
          throw new Error("Data kos tidak ditemukan")
        }

        setKosList(res.data.data)
        setError(null)
      } catch (err: any) {
        console.error("Gagal memuat kos:", err)
        setError("Gagal memuat data kos")
        setKosList([])
      } finally {
        setLoading(false)
      }
    }

    fetchKos()
  }, [])

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-sm">{error}</p>
        <p className="text-gray-500 text-xs mt-1">Pastikan server backend berjalan dengan baik</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse" />
        ))}
      </div>
    )
  }

  if (kosList.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Belum ada kos yang tersedia</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {kosList.map((kos) => (
        <KosCard key={kos.id} kos={kos} />
      ))}
    </div>
  )
}
