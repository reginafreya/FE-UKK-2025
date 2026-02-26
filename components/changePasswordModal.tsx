"use client";

import { useState } from "react";
import Modal from "@/components/modal";
import { ButtonPrimary, ButtonDanger, ButtonSuccess } from "@/components/buttonComponent";
import { BASE_API_URL } from "@/global";
import { getCookie } from "@/lib/client-cookie";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

interface ChangePasswordModalProps {
  isShow: boolean;
  onClose: (state: boolean) => void;
}

const ChangePasswordModal = ({ isShow, onClose }: ChangePasswordModalProps) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("Semua field harus diisi");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password baru minimal 6 karakter");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Konfirmasi password tidak cocok");
      return;
    }

    setLoading(true);
    try {
      const token = getCookie("token");
      const response = await axios.put(
        `${BASE_API_URL}/user/me/password`,
        { oldPassword, newPassword, confirmPassword },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status) {
        toast.success("Password berhasil diubah");
        onClose(false);
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(response.data.message || "Gagal mengubah password");
      }
    } catch (error: any) {
      console.error("Error changing password:", error);
      toast.error(error.response?.data?.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose(false);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <>
      <ToastContainer containerId="changePasswordToast" />
      <Modal isShow={isShow} onClose={handleClose}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="sticky top-0 bg-white px-5 pt-5 pb-3 shadow">
            <div className="w-full flex items-center">
              <div className="flex flex-col">
                <strong className="font-bold text-2xl">Ubah Password</strong>
                <small className="text-slate-400 text-sm">Masukkan password lama dan password baru</small>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Password Lama</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Masukkan password lama"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password Baru</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Masukkan password baru (min 6 karakter)"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Password Baru</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C17A6B] focus:border-transparent"
                placeholder="Konfirmasi password baru"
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

export default ChangePasswordModal;
