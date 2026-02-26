"use client";

import { useState, useEffect } from "react";
import { BASE_API_URL } from "@/global";
import { getCookies } from "@/lib/server-cookie";
import { get, post, put, drop } from "@/lib/api-brigde";
import { toast } from "react-toastify";

interface Facility {
  id: number;
  facility: string;
}

interface FacilityModalProps {
  kosId: number;
  isOpen: boolean;
  onClose: () => void;
  onFacilityUpdated: () => void;
}

export default function FacilityModal({
  kosId,
  isOpen,
  onClose,
  onFacilityUpdated,
}: FacilityModalProps) {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [newFacility, setNewFacility] = useState("");
  const [editingFacility, setEditingFacility] = useState<Facility | null>(null);
  const [editValue, setEditValue] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) loadFacilities();
  }, [isOpen]);

  // ✅ Load fasilitas dari API
  const loadFacilities = async () => {
    try {
      const token = await getCookies("token");
      const res = await get(`${BASE_API_URL}/kos/${kosId}/facility`, token);

      const data = Array.isArray(res?.data?.data)
        ? res.data.data
        : Array.isArray(res?.data)
        ? res.data
        : [];

      setFacilities(data);
    } catch (error) {
      console.error("Error loading facilities:", error);
      toast.error("Gagal memuat fasilitas");
      setFacilities([]);
    }
  };

  // ✅ Tambah fasilitas
  const addFacility = async () => {
    if (!newFacility.trim()) return;
    setLoading(true);
    try {
      const token = await getCookies("token");
      const res = await post(
        `${BASE_API_URL}/kos/facility/${kosId}`,
        { facility: newFacility },
        token
      );
      if (res.status) {
        toast.success("Fasilitas berhasil ditambahkan");
        setNewFacility("");
        loadFacilities();
        onFacilityUpdated();
      }
    } catch (error) {
      console.error("Error adding facility:", error);
      toast.error("Gagal menambahkan fasilitas");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Edit fasilitas
  const updateFacility = async () => {
    if (!editingFacility || !editValue.trim()) return;
    setLoading(true);
    try {
      const token = await getCookies("token");
      const res = await put(
        `${BASE_API_URL}/kos/facility/${editingFacility.id}`,
        { facility: editValue },
        token
      );
      if (res.status) {
        toast.success("Fasilitas berhasil diperbarui");
        setEditingFacility(null);
        setEditValue("");
        loadFacilities();
        onFacilityUpdated();
      }
    } catch (error) {
      console.error("Error updating facility:", error);
      toast.error("Gagal memperbarui fasilitas");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Hapus fasilitas
  const deleteFacility = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus fasilitas ini?")) return;
    setLoading(true);
    try {
      const token = await getCookies("token");
      const res = await drop(`${BASE_API_URL}/kos/facility/${id}`, token);
      if (res.status) {
        toast.success("Fasilitas berhasil dihapus");
        loadFacilities();
        onFacilityUpdated();
      }
    } catch (error) {
      console.error("Error deleting facility:", error);
      toast.error("Gagal menghapus fasilitas");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-96 max-h-[90vh] overflow-y-auto shadow-lg border border-[#C17A6B]/20">
        <h3 className="text-lg font-bold mb-4 text-[#2E2B22]">
          Kelola Fasilitas Kos
        </h3>

        {/* Tambah Fasilitas */}
        <div className="mb-4">
          <input
            type="text"
            value={newFacility}
            onChange={(e) => setNewFacility(e.target.value)}
            placeholder="Nama fasilitas baru"
            className="w-full p-2 border border-[#C17A6B]/40 rounded-lg focus:ring-2 focus:ring-[#C17A6B]/30 outline-none mb-2"
          />
          <button
            onClick={addFacility}
            disabled={loading}
            className="w-full bg-[#C17A6B] hover:bg-[#A56559] text-white py-2 rounded-lg transition disabled:opacity-50"
          >
            Tambah Fasilitas
          </button>
        </div>

        {/* Daftar Fasilitas */}
        <div className="space-y-2">
          {facilities.length > 0 ? (
            facilities.map((facility) => (
              <div
                key={facility.id}
                className="flex items-center gap-2 p-2 border rounded-lg bg-[#F9F7F4]"
              >
                {editingFacility?.id === facility.id ? (
                  <>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="flex-1 p-1 border rounded-lg"
                    />
                    <button
                      onClick={updateFacility}
                      disabled={loading}
                      className="px-3 py-1 bg-[#707B6D] text-white rounded-lg text-sm hover:bg-[#5E675B]"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => setEditingFacility(null)}
                      className="px-3 py-1 bg-gray-400 text-white rounded-lg text-sm hover:bg-gray-500"
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-[#2E2B22]">
                      {facility.facility}
                    </span>
                    <button
                      onClick={() => {
                        setEditingFacility(facility);
                        setEditValue(facility.facility);
                      }}
                      className="px-3 py-1 bg-[#F7B32B] text-white rounded-lg text-sm hover:bg-[#E1A821]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteFacility(facility.id)}
                      disabled={loading}
                      className="px-3 py-1 bg-[#D9534F] text-white rounded-lg text-sm hover:bg-[#C43E3A]"
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm italic text-center">
              Belum ada fasilitas.
            </p>
          )}
        </div>

        {/* Tutup Modal */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#707B6D] text-white rounded-lg hover:bg-[#5E675B]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
