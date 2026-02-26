"use client"

import type React from "react"
import type { IUser } from "@/app/types"
import { ButtonPrimary, ButtonDanger, ButtonSuccess } from "@/components/buttonComponent"
import FileInput from "@/components/FileInput"
import Modal from "@/components/modal"
import { BASE_API_URL, BASE_IMAGE_PROFILE } from "@/global"
import { putFile } from "@/lib/api-brigde"
import { getCookie } from "@/lib/client-cookie"
import { useRouter } from "next/navigation"
import { FormEvent, useRef, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import Image from "next/image"

const UploadProfilePhoto = ({ selectedUser }: { selectedUser: IUser }) => {
  const [isShow, setIsShow] = useState<boolean>(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>("")
  const router = useRouter()
  const TOKEN = getCookie("token") || ""
  const formRef = useRef<HTMLFormElement>(null)

  const handleFileChange = (file: File | null) => {
    if (file) {
      setFile(file)
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    } else {
      setFile(null)
      setPreview("")
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()
      if (!file) {
        toast("Pilih file terlebih dahulu", {
          hideProgressBar: true,
          containerId: "toastProfile",
          type: "warning",
        })
        return
      }

      // ✅ URL backend sesuai format yang benar
      const url = `${BASE_API_URL}/user/me`
      const payload = new FormData()
      payload.append("picture", file)

      const { data } = await putFile(url, payload, TOKEN)

      if (data.status) {
        setIsShow(false)
        setFile(null)
        setPreview("")
        toast(data?.message, {
          hideProgressBar: true,
          containerId: "toastProfile",
          type: "success",
        })
        setTimeout(() => router.refresh(), 1000)
      } else {
        toast(data?.message, {
          hideProgressBar: true,
          containerId: "toastProfile",
          type: "warning",
        })
      }
    } catch (error) {
      console.log(error)
      toast("Terjadi kesalahan", {
        hideProgressBar: true,
        containerId: "toastProfile",
        type: "error",
      })
    }
  }

  return (
    <div>
      <ToastContainer containerId="toastProfile" />
      <div className="m-2 bg-white rounded-lg p-4 border-t-4 border-t-primary shadow-md">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="w-full md:w-4/12 p-2">
            <Image
              width={100}
              height={100}
              src={`${BASE_IMAGE_PROFILE}${selectedUser.userPicture}`}
              alt="Profile Picture"
              className="rounded-lg object-cover border border-gray-200"
              unoptimized
            />
          </div>
          <div className="w-full md:w-8/12 p-2 flex flex-col justify-center">
            <h4 className="text-xl font-bold">{selectedUser.name}</h4>
            <p className="text-sm text-secondary">{selectedUser.role}</p>
            <ButtonPrimary type="button" onClick={() => setIsShow(true)} className="mt-3 w-fit">
              Ubah Foto Profil
            </ButtonPrimary>
          </div>
        </div>
      </div>

      {/* Modal Upload */}
      <Modal isShow={isShow} onClose={(state) => setIsShow(state)}>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="sticky top-0 bg-white px-5 pt-5 pb-3 shadow">
            <div className="w-full flex items-center">
              <div className="flex flex-col">
                <strong className="font-bold text-2xl">Ubah Foto Profil</strong>
                <small className="text-slate-400 text-sm">Upload foto baru (Max 2MB, JPG/JPEG/PNG)</small>
              </div>
              <div className="ml-auto">
                <button type="button" className="text-slate-400" onClick={() => setIsShow(false)}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <FileInput
              id="photo-input"
              acceptTypes={["image/png", "image/jpeg", "image/jpg"]}
              onChange={handleFileChange}
              label="Pilih Foto"
              required={false}
            />

            {preview && (
              <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-300">
                <Image src={preview || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
              </div>
            )}
          </div>

          <div className="w-full p-5 flex rounded-b-2xl shadow">
            <div className="flex ml-auto gap-2">
              <ButtonDanger
                type="button"
                onClick={() => {
                  setIsShow(false)
                  setFile(null)
                  setPreview("")
                }}
              >
                Batal
              </ButtonDanger>
              <ButtonSuccess type="submit">Simpan</ButtonSuccess>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default UploadProfilePhoto


// "use client"

// import type React from "react"
// import type { IUser } from "@/app/types"
// import { ButtonPrimary } from "@/components/buttonComponent"
// import FileInput from "@/components/FileInput"
// import  Modal from "@/components/modal"
// import { BASE_API_URL, BASE_IMAGE_PROFILE } from "@/global"
// import { putFile } from "@/lib/api-brigde"
// import { getCookie } from "@/lib/client-cookie"
// import { useRouter } from "next/navigation"
// import { type FormEvent, useRef, useState } from "react"
// import { toast, ToastContainer } from "react-toastify"
// import Image from "next/image"

// const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
//   <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
// )

// const UploadProfilePhoto = ({ selectedUser }: { selectedUser: IUser }) => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [file, setFile] = useState<File | null>(null)
//   const [preview, setPreview] = useState<string>("")
//   const router = useRouter()
//   const TOKEN = getCookie("token") || ""
//   const formRef = useRef<HTMLFormElement>(null)

//   const handleFileChange = (file: File | null) => {
//     if (file) {
//       setFile(file)
//       const reader = new FileReader()
//       reader.onloadend = () => {
//         setPreview(reader.result as string)
//       }
//       reader.readAsDataURL(file)
//     } else {
//       setFile(null)
//       setPreview("")
//     }
//   }

//   const handleSubmit = async (e: FormEvent) => {
//     try {
//       e.preventDefault()
//       if (!file) {
//         toast("Pilih file terlebih dahulu", {
//           hideProgressBar: true,
//           containerId: "toastProfile",
//           type: "warning",
//         })
//         return
//       }

//       const url = `${BASE_API_URL}/user/me`
//       const payload = new FormData()
//       payload.append("picture", file)

//       const { data } = await putFile(url, payload, TOKEN)
//       if (data.status) {
//         setIsOpen(false)
//         setFile(null)
//         setPreview("")
//         toast(data?.message, {
//           hideProgressBar: true,
//           containerId: "toastProfile",
//           type: "success",
//         })
//         setTimeout(() => router.refresh(), 1000)
//       } else {
//         toast(data?.message, {
//           hideProgressBar: true,
//           containerId: "toastProfile",
//           type: "warning",
//         })
//       }
//     } catch (error) {
//       console.log(error)
//       toast("Terjadi kesalahan", {
//         hideProgressBar: true,
//         containerId: "toastProfile",
//         type: "error",
//       })
//     }
//   }

//   return (
//     <>
//       <ToastContainer containerId="toastProfile" />
//       <Card>
//         <h3 className="text-lg font-semibold mb-2">Foto Profil</h3>
//         <p className="text-gray-600 text-sm mb-4">Kelola foto profil Anda</p>
//         <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-dashed border-blue-300 bg-blue-50 mb-4">
//           <Image
//             src={`${BASE_IMAGE_PROFILE}/${selectedUser.userPicture}`}
//             alt={selectedUser.name}
//             fill
//             className="object-cover"
//             unoptimized
//           />
//         </div>
//       <ButtonPrimary onClick={() => setIsOpen(true)} className="w-full">
//           Ubah Foto Profil
//         </ButtonPrimary>
//       </Card>

//       {/* Upload Modal */}
//       <Modal isShow={isOpen} onClose={(status: boolean) => setIsOpen(status)}>
//         <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
//           <p className="text-sm text-gray-600">Upload foto baru (Max 2MB, JPG/JPEG/PNG)</p>

//           <FileInput
//                       id="photo-input"
//                       acceptTypes={["image/png", "image/jpeg", "image/jpg"]}
//                       onChange={handleFileChange}
//                       label="Pilih Foto" required={false}          />

//           {preview && (
//             <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-300">
//               <Image src={preview || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
//             </div>
//           )}

//           <div className="flex gap-2 justify-end">
//             <ButtonPrimary
//               type="button"
//               onClick={() => {
//                 setIsOpen(false)
//                 setFile(null)
//                 setPreview("")
//               }}
//             >
//               Batal
//             </ButtonPrimary>
//             <ButtonPrimary type="submit">
//               Simpan
//             </ButtonPrimary>
//           </div>
//         </form>
//       </Modal>
//     </>
//   )
// }

// export default UploadProfilePhoto
