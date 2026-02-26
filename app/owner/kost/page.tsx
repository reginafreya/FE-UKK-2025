"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import { BASE_API_URL, BASE_IMAGE_KOS } from "@/global"
import { getCookies } from "@/lib/server-cookie"
import { get } from "@/lib/api-brigde"
import type { IKos } from "@/app/types"

import { ButtonPrimary, ButtonDanger, ButtonSuccess } from "@/components/buttonComponent"
import AddKos from "./addKost"
import EditKos from "./editKost"
import DeleteKos from "./deleteKost"
import FacilityModal from "./facilityModal"
import Search from "./search"

export default function KostPage() {
  const router = useRouter()
  const [kosList, setKosList] = useState<IKos[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedKos, setSelectedKos] = useState<IKos | null>(null)
  const [facilityKosId, setFacilityKosId] = useState<number | null>(null)
  const [searchKeyword, setSearchKeyword] = useState("")

  const fetchKos = async (keyword?: string) => {
    try {
      setLoading(true)
      const token = await getCookies("token")
      if (!token) {
        router.push("/login")
        return
      }
      let endpoint = `${BASE_API_URL}/kos/my-kos`
      if (keyword) endpoint += `?search=${keyword}`
      const res = await get(endpoint, token)
      const data = res?.data?.data || res?.data || []
      if (!Array.isArray(data)) throw new Error("Data kosong atau tidak valid")
      setKosList(data)
    } catch (err: any) {
      console.error("Gagal memuat data kos:", err)
      setError("Gagal memuat data kos.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchKos(searchKeyword)
  }, [searchKeyword])

  const handleFacilityUpdated = () => {
    fetchKos(searchKeyword)
  }

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D]">Memuat data kos...</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9F7F4]">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      <ToastContainer containerId="toastKos" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#C17A6B]/20 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <h1 className="text-xl font-bold text-[#2E2B22]">Kelola Kos Anda</h1>

          <div className="flex items-center gap-3">
            <Search url="/kos" search={searchKeyword} />
            <AddKos/>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="mb-6">
          <p className="text-[#707B6D]">
            Total Kos: <span className="font-bold text-[#2E2B22]">{kosList.length}</span>
          </p>
        </div>

        {kosList.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-[#C17A6B]/10 shadow-sm">
            <p className="text-[#707B6D] text-lg">Belum ada kos yang Anda tambahkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kosList.map((kos) => (
              <div
                key={kos.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-[#C17A6B]/10"
              >
                {/* Gambar */}
                <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                  <Image
                    src={
                      kos.kosimage?.[0]?.file
                        ? `${BASE_IMAGE_KOS}${kos.kosimage[0].file.replace(/^\/kos_picture\//, "")}`
                        : "/kost-building.jpg"
                    }
                    alt={kos.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Konten */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-[#2E2B22] line-clamp-2">{kos.name}</h3>
                  <p className="text-sm text-[#707B6D] line-clamp-1">{kos.address}</p>

                  <div className="pt-2 border-t border-[#999]/20">
                    <p className="text-lg font-bold text-[#C17A6B]">
                      Rp {kos.pricePerMonth?.toLocaleString("id-ID")}/bulan
                    </p>
                  </div>

                  {/* Fasilitas */}
                  {kos.kosfacility && kos.kosfacility.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {kos.kosfacility.slice(0, 3).map((f, i) => (
                        <span
                          key={i}
                          className="text-xs bg-[#C17A6B]/10 text-[#C17A6B] rounded-full px-2.5 py-1 font-medium"
                        >
                          {f.facility}
                        </span>
                      ))}
                      {kos.kosfacility.length > 3 && (
                        <span className="text-xs text-[#707B6D] px-2.5 py-1">
                          +{kos.kosfacility.length - 3} lagi
                        </span>
                      )}
                    </div>
                  )}

                  {/* Tombol Aksi */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    <EditKos selectedKos={kos} />
                    <DeleteKos selectedKos={kos} />
                    <ButtonPrimary
                      className="flex-1 text-sm py-2"
                      onClick={() => setFacilityKosId(kos.id)}
                    >
                      Fasilitas
                    </ButtonPrimary>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal Fasilitas */}
      {facilityKosId && (
        <FacilityModal
          kosId={facilityKosId}
          isOpen={!!facilityKosId}
          onClose={() => setFacilityKosId(null)}
          onFacilityUpdated={handleFacilityUpdated}
        />
      )}
    </div>
  )
}
