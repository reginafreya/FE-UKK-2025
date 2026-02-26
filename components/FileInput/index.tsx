"use client"

import React, { useState } from "react"
import { AlertWarning } from "../alert"

type Props = {
  disabled?: boolean
  acceptTypes: string[] // contoh: ["image/png", "image/jpeg"]
  onChange: (file: File | null) => void
  className?: string
  required?: boolean
  id?: string
  label?: string
  maxSize?: number // default: 2MB
}

const FileInput = ({
  disabled = false,
  acceptTypes,
  onChange,
  className = "",
  required = false,
  id,
  label,
  maxSize = 2 * 1024 * 1024, // 2MB default
}: Props) => {
  const [message, setMessage] = useState("")
  const acceptString = acceptTypes.join(",") // format HTML untuk accept

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target
    const file = target.files?.[0]
    setMessage("")

    if (!file) {
      onChange(null)
      return
    }

    // ✅ Validasi tipe file
    if (!acceptTypes.includes(file.type)) {
      target.value = ""
      setMessage(`Tipe file '${file.type}' tidak didukung. Gunakan: ${acceptString}`)
      onChange(null)
      return
    }

    // ✅ Validasi ukuran file
    if (file.size > maxSize) {
      target.value = ""
      setMessage(`Ukuran file melebihi batas ${(maxSize / 1024 / 1024).toFixed(1)} MB`)
      onChange(null)
      return
    }

    // ✅ Jika valid
    onChange(file)
  }

  return (
    <div className="w-full flex flex-col gap-1 my-2">
      {label && (
        <strong className="text-xs font-bold text-slate-500">{label}</strong>
      )}

      <input
        type="file"
        id={id}
        disabled={disabled}
        required={required}
        accept={acceptString}
        onChange={handleFileInput}
        className={`text-sm w-full rounded-md p-2 bg-slate-50 border border-gray-200 focus:border-slate-500 focus:outline-none ${className}`}
      />

      {message && <AlertWarning title="Peringatan">{message}</AlertWarning>}
    </div>
  )
}

export default FileInput