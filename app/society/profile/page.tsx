"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ButtonPrimary, ButtonInfoOutline } from "@/components/buttonComponent";
import { BASE_API_URL } from "@/global";
import axios from "axios";
import { getCookie } from "@/lib/client-cookie";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import type { IUser } from "@/app/types";

// ========================
// EDIT PROFILE MODAL
// ========================
interface EditProfileModalProps {
  isShow: boolean;
  onClose: () => void;
  user: IUser;
  onUpdate: (updatedUser: IUser) => void;
}

function EditProfileModal({ isShow, onClose, user, onUpdate }: EditProfileModalProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone || "");
  }, [user]);

  const handleSubmit = async () => {
    const token = getCookie("token");
    if (!token) return toast.error("Token tidak ditemukan");

    try {
      const response = await axios.put(
        `${BASE_API_URL}/user/me`,
        { name, email, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.status) {
        toast.success("Profil berhasil diperbarui");
        onUpdate(response.data.data);
        onClose();
      } else {
        toast.error("Gagal memperbarui profil");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat update profil");
    }
  };

  if (!isShow) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Ubah Profil</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama"
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telepon"
          className="w-full mb-3 p-2 border rounded"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">Batal</button>
          <ButtonPrimary onClick={handleSubmit}>Simpan</ButtonPrimary>
        </div>
      </div>
    </div>
  );
}

// ========================
// CHANGE PASSWORD MODAL
// ========================
interface ChangePasswordModalProps {
  isShow: boolean;
  onClose: () => void;
}

function ChangePasswordModal({ isShow, onClose }: ChangePasswordModalProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async () => {
    if (newPassword !== confirmPassword) {
      return toast.error("Password baru dan konfirmasi tidak sama");
    }

    const token = getCookie("token");
    if (!token) return toast.error("Token tidak ditemukan");

    try {
      const response = await axios.put(
        `${BASE_API_URL}/user/change-password`,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.status) {
        toast.success("Password berhasil diperbarui");
        onClose();
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(response.data.message || "Gagal memperbarui password");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat update password");
    }
  };

  if (!isShow) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Ubah Password</h2>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="Password Saat Ini"
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Password Baru"
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Konfirmasi Password"
          className="w-full mb-3 p-2 border rounded"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">Batal</button>
          <ButtonPrimary onClick={handleSubmit}>Simpan</ButtonPrimary>
        </div>
      </div>
    </div>
  );
}

// ========================
// OWNER PROFILE PAGE
// ========================
export default function OwnerProfilePage() {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const token = getCookie("token");
      if (!token) {
        toast.error("Token tidak ditemukan");
        return;
      }

      const response = await axios.get(`${BASE_API_URL}/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.status) {
        setUser(response.data.data);
      } else {
        toast.error("Gagal memuat profil");
      }
    } catch (error) {
      console.error("Error loading profile:", error);
      toast.error("Gagal memuat profil");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = (updatedUser: IUser) => {
    setUser(updatedUser);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F4]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C17A6B] mx-auto mb-4"></div>
          <p className="text-[#707B6D] font-medium">Memuat profil...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F4]">
        <p className="text-[#707B6D] font-medium">Gagal memuat profil</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#2E2B22]">Profil Anda</h1>
          <p className="text-[#707B6D] mt-1">Kelola informasi pribadi Anda</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-[#C17A6B]/10 overflow-hidden">
          {/* Header Background */}
          <div className="h-24 bg-gradient-to-r from-[#C17A6B] to-[#A8635C]"></div>

          {/* Content */}
          <div className="px-6 pb-6">
            {/* Avatar Section */}
            <div className="flex flex-col items-center -mt-12 mb-6">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#C17A6B] shadow-md">
                <Image
                  src="/image/user2.jpg"
                  alt="Profile"
                  width={96}
                  height={96}
                  className="object-cover"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-[#707B6D] mb-2">NAMA LENGKAP</label>
                <p className="text-lg font-semibold text-[#2E2B22] bg-[#F9F7F4] rounded-lg p-3">{user.name || "-"}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#707B6D] mb-2">EMAIL</label>
                <p className="text-lg font-semibold text-[#2E2B22] bg-[#F9F7F4] rounded-lg p-3">{user.email || "-"}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#707B6D] mb-2">NOMOR TELEPON</label>
                <p className="text-lg font-semibold text-[#2E2B22] bg-[#F9F7F4] rounded-lg p-3">{user.phone || "-"}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#707B6D] mb-2">PERAN</label>
                <span className="text-sm font-bold px-4 py-2 rounded-full bg-[#C17A6B]/15 text-[#C17A6B]">
                  {user.role === "owner" ? "🏢 Pemilik Kos" : "👤 Pencari Kos"}
                </span>
              </div>

              <div className="flex gap-3 pt-4">
                <ButtonPrimary className="flex-1" onClick={() => setShowEditModal(true)}>
                  Ubah Profil
                </ButtonPrimary>
                <ButtonInfoOutline className="flex-1 bg-transparent" onClick={() => setShowPasswordModal(true)}>
                  Ubah Password
                </ButtonInfoOutline>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <EditProfileModal
        isShow={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={user}
        onUpdate={handleUpdateProfile}
      />
      <ChangePasswordModal
        isShow={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />

      <ToastContainer />
    </div>
  );
}
