"use client"

import { BASE_API_URL } from "@/global"
import { post } from "@/lib/api-brigde"
import { getCookie } from "@/lib/client-cookie"
import { useRouter } from "next/navigation"
import { type FormEvent, useRef, useState } from "react"
import { toast } from "react-toastify"
import { ButtonPrimary, ButtonSuccess, ButtonDanger } from "@/components/buttonComponent"
import { InputGroupComponent } from "@/components/inputComponent"
import Modal from "@/components/modal"
import FileInput from "@/components/FileInput"

interface IKos {
  name: string
  address: string
  pricePerMonth: number
  description: string
  gender: "male" | "female" | "all"
}

const AddKos = () => {
  const [isShow, setIsShow] = useState<boolean>(false)

  const [kos, setKos] = useState<IKos>({
    name: "",
    address: "",
    pricePerMonth: 0,
    description: "",
    gender: "all",
  })

  const router = useRouter()
  const TOKEN = getCookie("token") || ""
  const [file, setFile] = useState<File | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const openModal = () => {
    setKos({
      name: "",
      address: "",
      pricePerMonth: 0,
      description: "",
      gender: "all",
    })
    setFile(null)
    setIsShow(true)
    if (formRef.current) formRef.current.reset()
  }

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()
      const url = `${BASE_API_URL}/kos`
      const { name, address, pricePerMonth, description, gender } = kos

      const payload = new FormData()
      payload.append("name", name || "")
      payload.append("address", address || "")
      payload.append("pricePerMonth", pricePerMonth !== undefined ? pricePerMonth.toString() : "0")
      payload.append("description", description || "")
      payload.append("gender", gender || "all")
      if (file !== null) payload.append("picture", file)

      const { data } = await post(url, payload, TOKEN)
      if (data?.status) {
        setIsShow(false)
        toast(data?.message, {
          hideProgressBar: true,
          containerId: `toastKos`,
          type: `success`,
        })
        setTimeout(() => router.refresh(), 1000)
      } else {
        toast(data?.message, {
          hideProgressBar: true,
          containerId: `toastKos`,
          type: `warning`,
        })
      }
    } catch (error) {
      console.log(error)
      toast(`Something Went Wrong`, {
        hideProgressBar: true,
        containerId: `toastKos`,
        type: `error`,
      })
    }
  }

  return (
    <div>
      <ButtonSuccess type="button" onClick={openModal}>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Kos
        </div>
      </ButtonSuccess>

      <Modal isShow={isShow} onClose={(state) => setIsShow(state)}>
        <form ref={formRef} onSubmit={handleSubmit}>
          {/* modal header */}
          <div className="sticky top-0 bg-white px-5 pt-5 pb-3 shadow">
            <div className="w-full flex items-center">
              <div className="flex flex-col">
                <strong className="font-bold text-2xl text">Create New Kos</strong>
                <small className="text-slate-400 text-sm">Managers can create kos items on this page.</small>
              </div>
              <div className="ml-auto">
                <button type="button" className="text-slate-400" onClick={() => setIsShow(false)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* end modal header */}

          {/* modal body */}
          <div className="p-5 text-slate-600">
            <InputGroupComponent
              id={`name`}
              type="text"
              value={kos.name}
              onChange={(val) => setKos({ ...kos, name: val })}
              required={true}
              label="Name"
            />

            <InputGroupComponent
              id={`address`}
              type="text"
              value={kos.address}
              onChange={(val) => setKos({ ...kos, address: val })}
              required={true}
              label="Address"
            />

            <InputGroupComponent
              id={`pricePerMonth`}
              type="number"
              value={kos.pricePerMonth.toString()}
              onChange={(val) => setKos({ ...kos, pricePerMonth: Number(val) })}
              required={true}
              label="Price (per month)"
            />

            <InputGroupComponent
              id={`description`}
              type="text"
              value={kos.description}
              onChange={(val) => setKos({ ...kos, description: val })}
              required={true}
              label="Description"
            />

            <div className="mb-4">
              <label htmlFor="gender" className="block text-sm font-medium mb-2">
                Gender
              </label>
              <select
                id="gender"
                value={kos.gender}
                onChange={(e) => setKos({ ...kos, gender: e.target.value as "male" | "female" | "all" })}
                className="w-full border border-gray-300 rounded px-3 py-2"
                required
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="all">All</option>
              </select>
            </div>

            <FileInput
              acceptTypes={["image/png", "image/jpeg", "image/jpg"]}
              id="kos_picture"
              label="Upload Picture (Max 2MB, JPG/JPEG/PNG)"
              onChange={(f) => setFile(f)}
              required={false}
            />
          </div>
          {/* end modal body */}

          {/* modal footer */}
          <div className="w-full p-5 flex rounded-b-2xl shadow">
            <div className="flex ml-auto gap-2">
              <ButtonDanger type="button" onClick={() => setIsShow(false)}>
                Cancel
              </ButtonDanger>
              <ButtonPrimary type="submit">Save</ButtonPrimary>
            </div>
          </div>
          {/* end modal footer */}
        </form>
      </Modal>
    </div>
  )
}

export default AddKos