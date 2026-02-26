"use client"
import type { IKos } from "@/app/types"
import { BASE_API_URL } from "@/global"
import { drop } from "@/lib/api-brigde"
import { getCookie } from "@/lib/client-cookie"
import { useRouter } from "next/navigation"
import type { FormEvent } from "react"
import { useState } from "react"
import { toast } from "react-toastify"

interface DeleteKosProps {
  selectedKos: IKos
}

const DeleteKos = ({ selectedKos }: DeleteKosProps) => {
  const [isShow, setIsShow] = useState<boolean>(false)
  const router = useRouter()

  const TOKEN = getCookie("token") || ""

  const openModal = () => {
    setIsShow(true)
  }

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault()
      const url = `${BASE_API_URL}/kos/${selectedKos.id}`
      const { data } = await drop(url, TOKEN)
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
      toast(`Something Wrong`, {
        hideProgressBar: true,
        containerId: `toastKos`,
        type: `error`,
      })
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => openModal()}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>

      {isShow && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h2 className="text-lg font-bold mb-4">Delete Kos</h2>
            <p className="mb-6">
              Are you sure you want to delete kos <b>{selectedKos.name}</b>?
            </p>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setIsShow(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DeleteKos