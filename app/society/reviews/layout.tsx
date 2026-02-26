import ManagerTemplate from "@/components/managerTemplate"
import MenuList from "../menulist"

export const metadata = {
    title: 'Reviews Society | Kostera',
    description: 'UKK 2025 SMK Telkom Malang',
}

type PropsLayout = {
    children: React.ReactNode
}
const RootLayout = ({ children }: PropsLayout) => {
    return (
        <ManagerTemplate title="Reviews" id="reviews" menuList={MenuList}>
            {children}
        </ManagerTemplate>
    )
}
export default RootLayout
