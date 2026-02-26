import ManagerTemplate from "@/components/managerTemplate"
import MenuList from "../menulist"

export const metadata = {
    title: 'Profile Society | Kostera',
    description: 'UKK 2025 SMK Telkom Malang',
}

type PropsLayout = {
    children: React.ReactNode
}
const RootLayout = ({ children }: PropsLayout) => {
    return (
        <ManagerTemplate title="Profile" id="profile" menuList={MenuList}>
            {children}
        </ManagerTemplate>
    )
}
export default RootLayout
