"use client"

import type React from "react"

import type { IUser } from "@/app/types"
import { ButtonPrimary } from "@/components/buttonComponent"
import { InputGroupComponent } from "@/components/inputComponent"
import { BASE_API_URL } from "@/global"
import { putFile } from "@/lib/api-brigde"
import { getCookie } from "@/lib/client-cookie"
import { useRouter } from "next/navigation"
import { type FormEvent, useState } from "react"
import { toast, ToastContainer } from "react-toastify"

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
)

const ChangePasswordForm = ({ selectedUser }: { selectedUser: IUser }) => {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const router = useRouter()
  const TOKEN = getCookie("token") || ""

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()

      if (password !== confirmPassword) {
        toast("Password tidak cocok", {
          hideProgressBar: true,
          containerId: "toastProfile",
          type: "warning",
        })
        return
      }

      if (password.length < 6) {
        toast("Password minimal 6 karakter", {
          hideProgressBar: true,
          containerId: "toastProfile",
          type: "warning",
        })
        return
      }

      const url = `${BASE_API_URL}/user/${selectedUser.id}`
      const payload = JSON.stringify({
        password: password,
      })
      const { data } = await putFile(url, payload, TOKEN)
      if (data.status) {
        setPassword("")
        setConfirmPassword("")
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
    <>
      <ToastContainer containerId="toastProfile" />
      <Card>
        <h3 className="text-lg font-semibold mb-2">Ubah Password</h3>
        <p className="text-gray-600 text-sm mb-4">Perbarui password akun Anda</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputGroupComponent
            label="Password Baru"
            type="password"
            id="password"
            value={password}
            onChange={(value) => setPassword(value)}
            required
            placeholder="Minimal 6 karakter"
          />

          <InputGroupComponent
            label="Konfirmasi Password"
            type="password"
            id="confirm-password"
            value={confirmPassword}
            onChange={(value) => setConfirmPassword(value)}
            required
            placeholder="Ulangi password baru"
          />

          <ButtonPrimary type="submit" className="w-full">
            Ubah Password
          </ButtonPrimary>
        </form>
      </Card>
    </>
  )
}

export default ChangePasswordForm



// "use client"

// import { IUser } from "@/app/types"
// import { ButtonPrimary } from "@/components/buttonComponent"
// import { BASE_API_URL } from "@/global"
// import { putFile } from "@/lib/api-brigde"
// import { getCookie } from "@/lib/client-cookie"
// import { useRouter } from "next/navigation"
// import { FormEvent, useRef, useState } from "react"
// import { toast, ToastContainer } from "react-toastify"
// import { InputGroupComponent } from "@/components/inputComponent"

// const ChangePassword = ({ selectedUser }: { selectedUser: IUser }) => {
//     const [user, setUser] = useState<IUser>({...selectedUser, password: ""})
//     const router = useRouter()
//     const TOKEN = getCookie("token") || ""

//     const handleSubmit = async (e: FormEvent) => {
//         try {
//             e.preventDefault()
//             const url = `${BASE_API_URL}/user/${selectedUser.id}`
//             const {password} = user
//             const payload = JSON.stringify({
//                 password: password,
//             })
//             const { data } = await putFile(url, payload, TOKEN)
//             if (data.status) {
//                 toast(data?.message, { hideProgressBar: true, containerId: `toastUser`, type: "success" })
//                 setTimeout(() => router.refresh(), 1000)
//             } else {
//                 toast(data?.message, { hideProgressBar: true, containerId: `toastUser`, type: "warning" })
//             }
//         } catch (error) {
//             console.log(error);
//             toast(`Something Wrong`, { hideProgressBar: true, containerId: `toastUser`, type: "error" })
//         }
//     }
//     return (
//         <div>
//             <ToastContainer containerId={`toastUser`} />
//             <div className="m-2 bg-white rounded-lg p-3 border-t-4 border-t-primary shadow-md">
//                 <strong className="font-bold text-xl">Change Password</strong>
//                 <form onSubmit={handleSubmit}>
//                     {/* modal body */}
//                     <div className="p-2">
//                         <InputGroupComponent id={`password`} type="password" value={user.password}
//                             onChange={val => setUser({ ...user, password: val })}
//                             required={true} label="New Password" />
//                     </div>
//                     {/* end modal body */}

//                     {/* modal footer */}
//                     <div className="w-full p-2">
//                         <ButtonPrimary type="submit">
//                             Save
//                         </ButtonPrimary>
//                     </div>
//                     {/* end modal footer */}
//                 </form>
//             </div>
//         </div>
//     )
// }
// export default ChangePassword