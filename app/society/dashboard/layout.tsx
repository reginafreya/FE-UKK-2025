import ManagerTemplate from "@/components/managerTemplate"
import MenuList from "../menulist"

export const metadata = {
    title: 'Dashboard Society | Kostera',
    description: 'UKK 2025 SMK Telkom Malang',
}

type PropsLayout = {
    children: React.ReactNode
}
const RootLayout = ({ children }: PropsLayout) => {
    return (
        <ManagerTemplate title="Dashboard" id="dashboard" menuList={MenuList}>
            {children}
        </ManagerTemplate>
    )
}
export default RootLayout