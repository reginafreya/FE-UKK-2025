"use client"

import type React from "react"

import { type IUser, UserRole } from "@/app/types"
import { ButtonPrimary } from "@/components/buttonComponent"
import { InputGroupComponent } from "@/components/inputComponent"
import Select from "@/components/select"
import { BASE_API_URL } from "@/global"
import { putFile } from "@/lib/api-brigde"
import { getCookie } from "@/lib/client-cookie"
import { useRouter } from "next/navigation"
import { type FormEvent, useState } from "react"
import { toast, ToastContainer } from "react-toastify"

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
)

const EditProfileForm = ({ selectedUser }: { selectedUser: IUser }) => {
  const [user, setUser] = useState<IUser>({ ...selectedUser })
  const router = useRouter()
  const TOKEN = getCookie("token") || ""

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()
      const url = `${BASE_API_URL}/user/${selectedUser.id}`
      const payload = JSON.stringify({
        name: user.name,
        email: user.email,
        phone: user.phone,
      })
      const { data } = await putFile(url, payload, TOKEN)
      if (data.status) {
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
        <h3 className="text-lg font-semibold mb-2">Informasi Umum</h3>
        <p className="text-gray-600 text-sm mb-4">Perbarui informasi profil Anda</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputGroupComponent
            label="Nama Lengkap"
            type="text"
            id="name"
            value={user.name}
            onChange={(value) => setUser({ ...user, name: value })}
            required
          />

          <InputGroupComponent
            label="Email"
            type="email"
            id="email"
            value={user.email}
            onChange={(value) => setUser({ ...user, email: value })}
            required
          />

          <InputGroupComponent
            label="Nomor Telepon"
            type="text"
            id="phone"
            value={user.phone}
            onChange={(value) => setUser({ ...user, phone: value })}
            required
          />

          <Select label="Role" id="role" value={user.role} onChange={() => {}} required disabled>
            <option value={UserRole.owner}>Owner</option>
            <option value={UserRole.society}>Society</option>
          </Select>

          <ButtonPrimary type="submit" className="w-full">
            Simpan Perubahan
          </ButtonPrimary>
        </form>
      </Card>
    </>
  )
}

export default EditProfileForm


// "use client";

// import { IUser, UserRole } from "@/app/types";
// import { ButtonPrimary } from "@/components/buttonComponent";
// import { BASE_API_URL } from "@/global";
// import { putFile } from "@/lib/api-brigde";
// import { getCookie } from "@/lib/client-cookie";
// import { useRouter } from "next/navigation";
// import { FormEvent, useRef, useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import { InputGroupComponent } from "@/components/inputComponent";
// import Select from "@/components/select";


// const editProfile = ({ selectedUser }: { selectedUser: IUser }) => {
//   const [user, setUser] = useState<IUser>({ ...selectedUser, password: "" });
//   const router = useRouter();
//   const TOKEN = getCookie("token") || "";

//   const handleSubmit = async (e: FormEvent) => {
//     try {
//       e.preventDefault();
//       const url = `${BASE_API_URL}/user/${selectedUser.id}`;
//       const { password } = user;
//       const payload = JSON.stringify({
//         password: password,
//       });
//       const { data } = await putFile(url, payload, TOKEN);
//       if (data.status) {
//         toast(data?.message, {
//           hideProgressBar: true,
//           containerId: `toastUser`,
//           type: "success",
//         });
//         setTimeout(() => router.refresh(), 1000);
//       } else {
//         toast(data?.message, {
//           hideProgressBar: true,
//           containerId: `toastUser`,
//           type: "warning",
//         });
//       }
//     } catch (error) {
//       console.log(error);
//       toast(`Something Wrong`, {
//         hideProgressBar: true,
//         containerId: `toastUser`,
//         type: "error",
//       });
//     }
//   };
//   return (
//     <div>
//       <ToastContainer containerId={`toastUser`} />
//       <div className="m-2 bg-white rounded-lg p-3 border-t-4 border-t-primary shadow-md">
//         <strong className="font-bold text-xl">General Information</strong>
//         <form onSubmit={handleSubmit}>
//           {/* modal body */}
//           <div className="p-2">
//             <InputGroupComponent
//               id={`name`}
//               type="text"
//               value={user.name}
//               onChange={(val) => setUser({ ...user, name: val })}
//               required={true}
//               label="Nama User"
//             />
//             <InputGroupComponent
//               id={`email`}
//               type="text"
//               value={user.email}
//               onChange={(val) => setUser({ ...user, email: val })}
//               required={true}
//               label="Email User"
//             />

//             <Select
//               id={`role`}
//               value={user.role}
//               label="Role User"
//               required={true}
//               onChange={(val) => setUser({ ...user, role: val as UserRole })}
//               disabled
//             >
//               <option value={UserRole.owner}>Owner</option>
//               <option value={UserRole.society}>Society</option>
//             </Select>

//             {/* <InputGroupComponent id={`role`} type="text" value={user.role} label="Role User"
//                             onChange={val => setUser({ ...user, role: val })} readOnly /> */}
//           </div>
//           {/* end modal body */}

//           {/* modal footer */}
//           <div className="w-full p-2">
//             <ButtonPrimary type="submit">Save</ButtonPrimary>
//           </div>
//           {/* end modal footer */}
//         </form>
//       </div>
//     </div>
//   );
// };
// export default editProfile;
