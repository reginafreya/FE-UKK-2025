"use client"

import { useState } from "react"
import BlogModal from "@/components/blogComponent/blog-modal"

export default function Page() {
  const [selectedBlog, setSelectedBlog] = useState<string | null>(null)

  const blogPosts = [
    {
      id: "article-1",
      title: "5 Tips Hemat di Kost",
      author: "Kaisya A.",
      date: "13 November 2025",
      image: "/image/kos4.jpg",
      content: `Menjadi anak kost itu seperti ikut "survival game" kehidupan nyata. Setiap bulan kita ditantang untuk bertahan hidup dengan kiriman uang yang terbatas, sambil tetap menjaga kesehatan, kebersihan, dan, tentu saja, kewarasan.

 💸 1. Kenali Pola Pengeluaranmu
Langkah pertama menuju hidup hemat adalah sadar uang ke mana pergi. Banyak anak kost yang boros tanpa sadar, karena tidak pernah mencatat pengeluaran kecil. Coba catat selama seminggu dan kamu akan kaget betapa cepat uang hilang.

 🍳 2. Masak Sendiri = Investasi Jangka Panjang
Banyak yang berpikir masak sendiri itu ribet, padahal justru bisa jadi penyelamat utama anak kost. Beli rice cooker multifungsi—bisa buat nasi, sup, mie, bahkan tumis sayur. Dengan Rp50.000 kamu bisa beli bahan untuk makan tiga kali.

 🛍️ 3. Belanja Cerdas, Jangan Emosional
Godaan diskon di marketplace memang luar biasa, tapi ingat: barang murah belum tentu perlu. Terapkan aturan 3 hari: kalau kamu masih ingin barang itu setelah 3 hari, berarti memang perlu.

 🧾 4. Buat Dana Darurat dan Tabungan Mini
Sisihkan minimal Rp10.000–20.000 per minggu ke dalam celengan. Walau kecil, nanti terasa saat butuh dana mendadak. Selain itu, buat juga "tabungan kecil bahagia" untuk reward diri sendiri.

 🌿 5. Hidup Sederhana, Pikiran Tenang
Hidup hemat itu bukan cuma soal uang, tapi soal gaya hidup. Biasakan bawa botol minum sendiri, matikan listrik saat keluar kamar, dan gunakan barang secukupnya.`,
    },
    {
      id: "article-2",
      title: "Rasanya Pulang ke Kost Setelah Liburan Panjang",
      author: "Aghastya N.",
      date: "13 November 2025",
      image: "/image/kos6.jpg",
      content: `Setelah berminggu-minggu dimanjakan oleh masakan ibu, kasur empuk, dan suasana rumah yang hangat, akhirnya tiba juga waktu yang sering bikin anak kost galau: balik ke kost.

 🧳 1. Kembali ke Realita Setelah Zona Nyaman
Saat sampai di depan pintu kost, pemandangan pertama sering kali bikin kaget: debu di meja, kulkas kosong, dan galon air tinggal setengah. Tapi setelah semua dibereskan, suasana kost terasa hangat lagi—seperti menyapa versi diri yang lebih mandiri.

 🧹 2. Bersih-Bersih = Terapi Kembali ke Rutinitas
Sebelum mulai kuliah atau kerja lagi, sempatkan bersih-bersih kamar. Ganti sprei, buang sampah lama, lap meja, dan semprot pengharum ruangan. Membersihkan kamar bukan sekadar soal kebersihan, tapi juga reset mental.

 🕰️ 3. Menyusun Ulang Rutinitas Harian
Liburan bikin jam tidur dan pola makan kacau. Nah, saat kembali ke kost, atur ulang rutinitas: tidur sebelum jam 12, bangun pagi, masak sarapan ringan, dan atur jadwal belajar.

 ❤️ 4. Kost: Rumah Kedua, Tempat Tumbuh
Kost memang bukan rumah pertama, tapi di sinilah banyak cerita terbentuk. Dari tawa tengah malam bareng teman, masak seadanya, sampai momen kesepian yang menguatkan.`,
    },
    {
      id: "article-3",
      title: "Tidur Nyenyak di Kost: Rahasia Bangun Segar",
      author: "Rean C.",
      date: "13 November 2025",
      image: "/image/kos8.jpg",
      content: `Tidur di kost itu kadang bukan perkara kasur empuk atau bantal banyak, tapi suasana dan kebiasaan. Banyak anak kost yang mengeluh susah tidur: kamar panas, suara bising, atau pikiran penuh tugas kuliah.

 🛏️ 1. Rapikan Kamar Sebelum Tidur
Kamar berantakan bikin otak sulit rileks. Biasakan 5 menit sebelum tidur untuk beresin meja, lipat selimut, dan matikan lampu yang nggak perlu. Lingkungan yang bersih bikin tubuh merasa aman dan siap istirahat.

 🌬️ 2. Ciptakan Suasana Nyaman
Kalau kamar sering panas, coba tambahkan kipas kecil atau pasang tirai tipis. Hindari lampu putih terang di malam hari—gunakan lampu tidur warna hangat. Kamu juga bisa tambahkan aroma terapi murah seperti lavender.

 ☕ 3. Hindari Kopi Malam & Main HP Berlebihan
Kopi dan layar biru adalah musuh utama tidur anak kost. Batasi konsumsi kafein setelah jam 6 sore dan coba matikan HP 15 menit sebelum tidur.

 📆 4. Disiplin Jam Tidur
Cobalah tidur dan bangun di jam yang sama setiap hari. Tubuhmu punya "jam biologis" yang perlu stabil untuk mengatur waktu istirahat yang efektif.

 ☀️ 5. Bangun Lebih Pagi, Hidup Lebih Ringan
Tidur cukup bikin kamu bangun dengan perasaan segar. Coba biasakan bangun sedikit lebih awal untuk menikmati udara pagi.`,
    },
  ]

  return (
    <div className="flex min-h-dvh flex-col bg-[#F9F7F4] text-[#2E2B22]">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#C17A6B]/30 bg-[#F9F7F4]/80 backdrop-blur supports-[backdrop-filter]:bg-[#F9F7F4]/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <a href="/" className="inline-flex items-center gap-2">
            <img src="/image/logo.png" alt="Kostera Logo" className="h-9 w-9" />
            <span className="text-2xl font-bold text-[#2E2B22]">Kostera</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#rooms" className="text-sm hover:text-[#C17A6B]">
              Kost
            </a>
            <a href="#benefits" className="text-sm hover:text-[#C17A6B]">
              Fitur
            </a>
            <a href="#testimonials" className="text-sm hover:text-[#C17A6B]">
              Testimoni
            </a>
            <a href="#blog" className="text-sm hover:text-[#C17A6B]">
              Blog
            </a>
            <a href="#contact" className="text-sm hover:text-[#C17A6B]">
              Kontak
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="/login"
              className="hidden rounded-lg px-4 py-2 text-sm hover:bg-[#C17A6B]/15 sm:inline-block text-[#2E2B22]"
            >
              Masuk
            </a>
            <a
              href="/register"
              className="rounded-lg bg-[#C17A6B] px-4 py-2 text-sm font-medium text-white hover:bg-[#A8635C]"
            >
              Daftar
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section
          aria-label="Hero"
          className="relative isolate"
          style={{
            backgroundImage: "url(/image/kos1.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#2E2B22]/50 via-[#707B6D]/30 to-[#2E2B22]/60" />
          <div className="container relative z-10 mx-auto grid min-h-[68vh] place-items-center px-4 py-20 text-center text-white">
            <div className="max-w-3xl space-y-6">
              <p className="inline-flex items-center justify-center gap-2 text-sm tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C17A6B]" /> Temukan Kost Idaman Anda
              </p>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
                Nikmati Pengalaman Nyaman Mencari Kost
              </h1>
              <p className="mx-auto max-w-2xl text-base text-white/90 sm:text-lg">
                Temukan kost sesuai kebutuhan Anda dengan mudah. Kostera hadir membantu mahasiswa, pekerja, dan perantau
                menemukan hunian yang nyaman, aman, dan sesuai budget.
              </p>
              <div className="flex items-center justify-center gap-3">
                <a
                  href="#rooms"
                  className="rounded-lg bg-[#C17A6B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A8635C]"
                >
                  Jelajahi Kost
                </a>
                <a
                  href="#benefits"
                  className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
                >
                  Pelajari Lebih Lanjut
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section aria-label="Ajakan masuk" className="w-full py-10">
          <div className="container mx-auto px-4">
            <div className="relative z-10 mx-auto max-w-5xl rounded-2xl border border-[#C17A6B]/30 bg-white shadow-md">
              <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-[#2E2B22]">Mulai cari kost di Kostera</h3>
                  <p className="text-sm text-[#707B6D]">
                    Nikmati fitur pencarian lengkap dengan filter lokasi, fasilitas, hingga harga.
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href="/login"
                    className="rounded-lg bg-[#C17A6B] px-4 py-2 text-sm font-medium text-white hover:bg-[#A8635C]"
                  >
                    Masuk
                  </a>
                  <a
                    href="/register"
                    className="rounded-lg border border-[#C17A6B]/40 px-4 py-2 text-sm hover:bg-[#C17A6B]/10 text-[#2E2B22]"
                  >
                    Daftar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang */}
        <section className="w-full py-12 md:py-20">
          <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-[1.1fr_1fr]">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <img src="/image/kos3.jpg" alt="Ruang komunal kost modern" className="h-full w-full object-cover" />
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-wider text-[#C17A6B] font-semibold">Tentang Kostera</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-[#2E2B22]">
                Platform Kost Aman & Terverifikasi
              </h2>
              <p className="text-[#707B6D]">
                Kostera hadir sebagai solusi mencari hunian yang aman, nyaman, dan transparan. Setiap listing kost telah
                melalui verifikasi sehingga Anda bisa memilih tanpa khawatir.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C17A6B]/30 bg-[#C17A6B]/10 px-3 py-1 text-sm">
                  Listing Terverifikasi
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#707B6D]/30 bg-[#707B6D]/10 px-3 py-1 text-sm">
                  Filter Lengkap
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2E2B22]/20 bg-[#2E2B22]/5 px-3 py-1 text-sm">
                  Lokasi Strategis
                </span>
              </div>
              <a
                href="#rooms"
                className="inline-flex rounded-lg bg-[#C17A6B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A8635C]"
              >
                Temukan Kost Sekarang
              </a>
            </div>
          </div>
        </section>

        {/* Keunggulan */}
        <section id="benefits" className="w-full bg-[#F0EBE3] py-12 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm uppercase tracking-wider text-[#C17A6B] font-semibold">Keunggulan</p>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl text-[#2E2B22]">Mengapa Memilih Kostera</h3>
            <p className="mx-auto mt-2 max-w-2xl text-[#707B6D]">
              Kami memahami kebutuhan pencari kos. Kostera membantu Anda menemukan tempat tinggal sesuai kebutuhan,
              dengan informasi yang jelas dan terpercaya.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#C17A6B]/10">
                <img src="/image/kos7.jpg" alt="Mudah & Cepat" className="mb-3 h-24 w-full object-cover rounded-lg" />
                <h4 className="font-semibold text-lg text-[#2E2B22]">Mudah & Cepat</h4>
                <p className="text-sm text-[#707B6D] mt-2">
                  Cari kos dengan filter harga, lokasi, dan fasilitas dalam hitungan detik.
                </p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#707B6D]/10">
                <img src="/image/kos8.jpg" alt="Terverifikasi" className="mb-3 h-24 w-full object-cover rounded-lg" />
                <h4 className="font-semibold text-lg text-[#2E2B22]">Terverifikasi</h4>
                <p className="text-sm text-[#707B6D] mt-2">
                  Setiap kost melalui pengecekan agar Anda merasa aman dan nyaman.
                </p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#2E2B22]/10">
                <img src="/image/kos9.jpg" alt="Lengkap" className="mb-3 h-24 w-full object-cover rounded-lg" />
                <h4 className="font-semibold text-lg text-[#2E2B22]">Lengkap</h4>
                <p className="text-sm text-[#707B6D] mt-2">
                  Informasi fasilitas, foto asli, dan testimoni penghuni tersedia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimoni */}
        <section id="testimonials" className="w-full py-12 md:py-20">
          <div className="container mx-auto text-center px-4">
            <h3 className="text-3xl font-bold text-[#2E2B22]">Apa Kata Mereka</h3>
            <p className="text-[#707B6D] mt-2">Pengalaman nyata dari pengguna Kostera</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#C17A6B]/10">
                <img src="/user.jpg" alt="Rani" className="mx-auto mb-3 h-16 w-16 rounded-full object-cover" />
                <p className="text-[#2E2B22]">
                  "Saya dapat kost dekat kampus dengan harga pas. Informasinya jelas dan terpercaya!"
                </p>
                <span className="mt-2 block text-sm font-semibold text-[#707B6D]">— Rani, Mahasiswa</span>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#707B6D]/10">
                <img src="/user2.jpg" alt="Budi" className="mx-auto mb-3 h-16 w-16 rounded-full object-cover" />
                <p className="text-[#2E2B22]">
                  "Mudah banget cari kos sesuai kebutuhan kerja. Nggak ribet, tinggal pilih."
                </p>
                <span className="mt-2 block text-sm font-semibold text-[#707B6D]">— Budi, Pekerja</span>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-[#2E2B22]/10">
                <img src="/image/kos2.jpg" alt="Sinta" className="mx-auto mb-3 h-16 w-16 rounded-full object-cover" />
                <p className="text-[#2E2B22]">
                  "Foto sesuai realita. Kost nyaman dan sesuai ekspektasi. Terima kasih Kostera."
                </p>
                <span className="mt-2 block text-sm font-semibold text-[#707B6D]">— Sinta, Freelancer</span>
              </div>
            </div>
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="w-full bg-[#F0EBE3] py-12 md:py-20">
          <div className="container mx-auto text-center px-4">
            <h3 className="text-3xl font-bold text-[#2E2B22]">Tips & Artikel Anak Kost</h3>
            <p className="text-[#707B6D] mt-2">Baca artikel seputar kehidupan kos dan tips hemat</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {blogPosts.map((post) => (
                <button
                  key={post.id}
                  onClick={() => setSelectedBlog(post.id)}
                  className="rounded-xl bg-white p-6 shadow-sm border border-[#C17A6B]/10 hover:shadow-md hover:border-[#C17A6B]/30 transition-all text-left"
                >
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="mb-3 h-24 w-full object-cover rounded-lg"
                  />
                  <h4 className="font-semibold text-[#2E2B22]">{post.title}</h4>
                  <p className="text-xs text-[#707B6D] mt-1">Oleh {post.author}</p>
                  <p className="text-sm text-[#707B6D] mt-2">Klik untuk baca selengkapnya →</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Kontak */}
        <section id="contact" className="w-full py-12 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl font-bold text-[#2E2B22]">Hubungi Kami</h3>
            <p className="text-[#707B6D] mt-2">Ada pertanyaan? Tim Kostera siap membantu Anda.</p>
            <div className="mt-6 flex justify-center gap-4">
              <a
                href="mailto:support@kostera.com"
                className="rounded-lg bg-[#C17A6B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A8635C]"
              >
                Email Kami
              </a>
              <a
                href="https://wa.me/6281918360637"
                className="rounded-lg border border-[#C17A6B]/40 px-6 py-3 text-sm hover:bg-[#C17A6B]/10 text-[#2E2B22]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#C17A6B]/30 bg-[#F9F7F4] py-6 text-center text-sm text-[#707B6D]">
        <p>© 2025 Kostera. Semua Hak Dilindungi.</p>
      </footer>

      {/* Blog Modal */}
      {selectedBlog && (
        <BlogModal post={blogPosts.find((p) => p.id === selectedBlog)!} onClose={() => setSelectedBlog(null)} />
      )}
    </div>
  )
}
