"use client"

import type { IUser } from "@/app/types"
import ProfileHeader from "./profile-header"
import EditProfileForm from "./editProfile"
import ChangePasswordForm from "./changePassword"
import UploadProfilePhoto from "./uploadProfile"
import OwnerStatistics from "./owner-statistic"

const OwnerProfileView = ({ selectedUser }: { selectedUser: IUser }) => {
  return (
    <div className="space-y-6">
      {/* Profile Header Section */}
      <ProfileHeader user={selectedUser} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Photo & Actions */}
        <div className="lg:col-span-1 space-y-4">
          <UploadProfilePhoto selectedUser={selectedUser} />
        </div>

        {/* Right Column - Forms */}
        <div className="lg:col-span-2 space-y-4">
          <EditProfileForm selectedUser={selectedUser} />
          <ChangePasswordForm selectedUser={selectedUser} />
        </div>
      </div>

      {/* Statistics Section */}
      <OwnerStatistics selectedUser={selectedUser} />
    </div>
  )
}

export default OwnerProfileView
