"use client"

import type { ReactNode } from "react"
import Link from "next/link"

type MenuItemProps = {
  icon: ReactNode
  label: string
  path: string
  active: boolean
}

const MenuItem = ({ icon, label, path, active }: MenuItemProps) => {
  return (
    <Link href={path}>
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 cursor-pointer ${
          active
            ? "bg-gradient-to-r from-[#F8897F] to-[#C17A6B] text-white shadow-md"
            : "text-[#3A3D3A] hover:bg-[#F5F3F0]"
        }`}
      >
        <div className="flex items-center justify-center w-5 h-5 shrink-0">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
      </div>
    </Link>
  )
}

export default MenuItem
