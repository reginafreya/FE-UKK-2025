import ManagerTemplate from "@/components/managerTemplate"
import MenuList from "../menuList"
import { ToastContainer } from "react-toastify"


export const metadata = {
   title: 'Booking | Kostera',
   description: 'UKK 2025 SMK Telkom Malang',
}


type PropsLayout = {
   children: React.ReactNode
}


const RootLayout = ({ children }: PropsLayout) => {
   return (
       <ManagerTemplate title="Booking" id="booking" menuList={MenuList}>
           {children}
      <ToastContainer containerId={`toastMenu`} />
       </ManagerTemplate>
   )
}


export default RootLayout