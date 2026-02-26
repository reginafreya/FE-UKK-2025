"use client";

import React, { useState } from "react";
import type { IKos } from "@/app/types";
import { BASE_API_URL, BASE_IMAGE_KOS } from "@/global";
import { getCookie } from "@/lib/client-cookie";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import FileInput from "@/components/FileInput";

interface EditKosProps {
  selectedKos: IKos;
}

export default function EditKos({ selectedKos }: EditKosProps) {
  const [kos, setKos] = useState<Partial<IKos>>({
    id: selectedKos.id,
    name: selectedKos.name,
    pricePerMonth: selectedKos.pricePerMonth,
    gender: selectedKos.gender,
    address: selectedKos.address,
    description: selectedKos.description,
  });

  const [file, setFile] = useState<File | null>(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const TOKEN = getCookie("token") || "";

  // --- NEW: safe image URL builder ---
  const buildImageUrl = (filePath?: string) => {
    if (!filePath) return "/no-image.jpg";
    // jika server sudah mengembalikan absolute URL, gunakan langsung
    if (filePath.startsWith("http://") || filePath.startsWith("https://"))
      return filePath;
    // pastikan tidak ada double slashes ketika menggabung
    const base = BASE_IMAGE_KOS.replace(/\/+$/, ""); // hapus slash di akhir
    const path = filePath.replace(/^\/+/, ""); // hapus slash di awal
    return `${base}/${path}`;
  };

  const currentImage = buildImageUrl(selectedKos?.kosimage?.[0]?.file?.replace(/^\/kos_picture\//, ""));

  // 🧠 Fungsi Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = `${BASE_API_URL}/kos/${kos.id}`;

      const payload = new FormData();
      payload.append("name", kos.name || "");
      payload.append("address", kos.address || "");
      payload.append("pricePerMonth", kos.pricePerMonth?.toString() || "0");
      payload.append("description", kos.description || "");
      payload.append("gender", kos.gender || "all");
      if (file) payload.append("picture", file);

      const res = await fetch(url, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
        body: payload,
      });

      const data = await res.json();

      if (res.ok && data?.status) {
        toast("Kos berhasil diupdate ✅", {
          hideProgressBar: true,
          containerId: "toastKos",
          type: "success",
        });
        setOpen(false);
        setTimeout(() => router.refresh(), 1000);
      } else {
        toast(data?.message || "Gagal update kos ❌", {
          hideProgressBar: true,
          containerId: "toastKos",
          type: "warning",
        });
      }
    } catch (err) {
      console.error(err);
      toast("Terjadi error saat update kos ❌", {
        hideProgressBar: true,
        containerId: "toastKos",
        type: "error",
      });
    }
  };

  return (
    <div>
      {/* Tombol Buka Modal */}
      <button
        onClick={() => setOpen(true)}
        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
      >
        Edit
      </button>

      {/* Modal Edit Kos */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded shadow-md w-96 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Edit Kos</h2>

            {/* PREVIEW GAMBAR SAAT INI */}
            {selectedKos?.kosimage?.[0]?.file && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-1">Gambar saat ini:</p>
                <img
                  src={currentImage}
                  alt="Gambar kos"
                  className="rounded-md border object-cover w-full h-40"
                />
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Nama Kos */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Nama Kos
                </label>
                <input
                  type="text"
                  value={kos.name || ""}
                  onChange={(e) => setKos({ ...kos, name: e.target.value })}
                  placeholder="Nama kos"
                  className="border p-2 rounded w-full"
                  required
                />
              </div>

              {/* Alamat */}
              <div>
                <label className="block text-sm font-medium mb-1">Alamat</label>
                <input
                  type="text"
                  value={kos.address || ""}
                  onChange={(e) => setKos({ ...kos, address: e.target.value })}
                  placeholder="Alamat kos"
                  className="border p-2 rounded w-full"
                  required
                />
              </div>

              {/* Harga per Bulan */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Harga per Bulan
                </label>
                <input
                  type="number"
                  value={kos.pricePerMonth || ""}
                  onChange={(e) =>
                    setKos({ ...kos, pricePerMonth: Number(e.target.value) })
                  }
                  placeholder="Harga per bulan"
                  className="border p-2 rounded w-full"
                  required
                />
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Deskripsi
                </label>
                <textarea
                  value={kos.description || ""}
                  onChange={(e) =>
                    setKos({ ...kos, description: e.target.value })
                  }
                  placeholder="Deskripsi kos"
                  className="border p-2 rounded w-full"
                  rows={3}
                  required
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium mb-1">Gender</label>
                <select
                  value={kos.gender || ""}
                  onChange={(e) =>
                    setKos({ ...kos, gender: e.target.value as IKos["gender"] })
                  }
                  className="border p-2 rounded w-full"
                  required
                >
                  <option value="">Pilih Gender</option>
                  <option value="male">Putra</option>
                  <option value="female">Putri</option>
                  <option value="all">Campur</option>
                </select>
              </div>

              {/* Upload Gambar Baru */}
              <FileInput
                acceptTypes={["image/png", "image/jpeg", "image/jpg"]}
                id="edit_kos_picture"
                label="Upload Picture (Max 2MB, JPG/JPEG/PNG)"
                onChange={(f) => setFile(f)}
                required={false}
              />

              {/* Tombol Submit */}
              <button
                type="submit"
                className="bg-blue-500 text-white py-2 w-full rounded hover:bg-blue-600"
              >
                Simpan Perubahan
              </button>
            </form>

            {/* Tombol Batal */}
            <button
              onClick={() => setOpen(false)}
              className="mt-3 w-full py-2 border rounded hover:bg-gray-100"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
