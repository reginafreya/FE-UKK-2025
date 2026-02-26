import ManagerTemplate from "@/components/managerTemplate"
import MenuList from "../menuList"
import { ToastContainer } from "react-toastify"


export const metadata = {
   title: 'Review | Kostera',
   description: 'UKK 2025 SMK Telkom Malang',
}


type PropsLayout = {
   children: React.ReactNode
}


const RootLayout = ({ children }: PropsLayout) => {
   return (
       <ManagerTemplate title="Kost" id="kost" menuList={MenuList}>
           {children}
      <ToastContainer containerId={`toastMenu`} />
       </ManagerTemplate>
   )
}


export default RootLayout