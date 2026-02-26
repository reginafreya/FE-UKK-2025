"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState("society")
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !password || !confirmPassword || !phone || !role) {
      toast.error("Semua field wajib diisi!", { containerId: "toastRegister" })
      return
    }
    if (password.length < 6) {
      toast.error("Password minimal 6 karakter!", { containerId: "toastRegister" })
      return
    }
    if (password !== confirmPassword) {
      toast.error("Password dan konfirmasi password tidak sama!", { containerId: "toastRegister" })
      return
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, confirmPassword, phone, role }),
      })

      const data = await res.json()

      if (!res.ok || !data.status) {
        toast.error(data.message || "Registrasi gagal!", { containerId: "toastRegister" })
        return
      }

      toast.success("Registrasi berhasil! Silakan login.", { containerId: "toastRegister" })

      setTimeout(() => {
        router.push("/login")
      }, 1500)
    } catch (error) {
      toast.error("Terjadi kesalahan server!", { containerId: "toastRegister" })
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: "url(/image/kos6.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#2E2B22]/60 to-[#707B6D]/40" />

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2 mb-6">
            <img src="/image/logo.png" alt="Kostera Logo" className="h-8 w-8 brightness-0 invert" />
            <span className="text-2xl font-bold text-white">Kostera</span>
          </a>
          <h1 className="text-2xl font-bold text-white mb-2">Buat Akun Baru</h1>
          <p className="text-white/80">Daftar untuk mulai mencari kost idamanmu</p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nama */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors text-white placeholder-white/60"
                placeholder="Nama lengkap Anda"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors text-white placeholder-white/60"
                placeholder="nama@email.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                Nomor HP
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors text-white placeholder-white/60"
                placeholder="08xxxxxxxxxx"
              />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-white mb-2">
                Daftar sebagai
              </label>
              <select
                id="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg text-white focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors"
              >
                <option value="society" className="text-[#2E2B22]">
                  Pencari Kost
                </option>
                <option value="owner" className="text-[#2E2B22]">
                  Pemilik Kost
                </option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors text-white placeholder-white/60 pr-12"
                  placeholder="Buat password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Konfirmasi Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-white mb-2">
                Konfirmasi Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 backdrop-blur border border-white/30 rounded-lg focus:ring-2 focus:ring-[#C17A6B] focus:border-[#C17A6B] transition-colors text-white placeholder-white/60"
                placeholder="Ulangi password"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#C17A6B] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#A8635C] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-colors"
            >
              Daftar
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/80">
              Sudah punya akun?{" "}
              <a href="/login" className="text-white hover:text-[#C17A6B] font-semibold">
                Masuk sekarang
              </a>
            </p>
          </div>
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <a href="/" className="text-white/80 hover:text-white text-sm">
            ← Kembali ke beranda
          </a>
        </div>
      </div>
      <ToastContainer containerId="toastRegister" position="top-center" />
    </div>
  )
}
