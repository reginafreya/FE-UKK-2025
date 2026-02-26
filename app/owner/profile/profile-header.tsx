"use client"

import type React from "react"
import type { IUser } from "@/app/types"
import Image from "next/image"
import { BASE_IMAGE_PROFILE } from "@/global"

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>
)

const ProfileHeader = ({ user }: { user: IUser }) => {
  return (
    <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-blue-300 shadow-md">
            <Image
              src={`${BASE_IMAGE_PROFILE}${user.userPicture}`}
              alt={user.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full border border-blue-200 capitalize">
                {user.role}
              </span>
              <span className="text-sm text-gray-600">📱 {user.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProfileHeader