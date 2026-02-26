"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/modal";
import { ButtonPrimary, ButtonDanger, ButtonSuccess } from "@/components/buttonComponent";
import { BASE_API_URL } from "@/global";
import { getCookie } from "@/lib/client-cookie";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import type { IUser } from "@/app/types";

interface EditProfileModalProps {
  isShow: boolean;
  onClose: (state: boolean) => void;
  user: IUser;
  onUpdate: (updatedUser: IUser) => void;
}

const EditProfileModal = ({ isShow, onClose, user, onUpdate }: EditProfileModalProps) => {
  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isShow) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
    }
  }, [isShow, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !phone) {
      toast.error("Semua field harus diisi");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Format email tidak valid");
      return;
    }

    setLoading(true);
    try {
      const token = getCookie("token");
      const response = await axios.put(
        `${BASE_API_URL}/user/me`,
        { name, email, phone },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status) {
        toast.success("Profil berhasil diperbarui");
        onUpdate({ ...user, name, email, phone });
        onClose(false);
      } else {
        toast.error(response.data.message || "Gagal memperbarui profil");
      }
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast.error(error.response?.data?.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose(false);
  };

  return (
    <>
      <ToastContainer containerId="editProfileToast" />
      <Modal isShow={isShow} onClose={handleClose}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="sticky top-0 bg-white px-5 pt-5 pb-3 shadow">
            <div className="w-full flex items-center">
              <div className="flex flex-col">
                <strong className="font-bold text-2xl">Ubah Profil</strong>
                <small className="text-slate-400 text-sm">Perbarui informasi pribadi Anda</small>
              </div>
              <div className="ml-auto">
                <button type="button" className="text-slate-400" onClick={handleClose}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Masukkan email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Masukkan nomor telepon"
                required
              />
            </div>
          </div>

          <div className="w-full p-5 flex rounded-b-2xl shadow">
            <div className="flex ml-auto gap-2">
              <ButtonDanger type="button" onClick={handleClose} disabled={loading}>
                Batal
              </ButtonDanger>
              <ButtonSuccess type="submit" disabled={loading}>
                {loading ? "Menyimpan..." : "Simpan"}
              </ButtonSuccess>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default EditProfileModal;
