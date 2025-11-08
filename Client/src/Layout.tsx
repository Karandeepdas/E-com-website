import Navbar from "./components/Navbar"
import { Outlet } from "react-router-dom"
import { Toaster } from "react-hot-toast"
export default function Layout(){
    return (
    <div className="w-screen">
    <Toaster  
    position="top-center"
    reverseOrder={false}/>
    <Navbar/> 
    <div className="pt-20">  
        <Outlet />
      </div>
   </div>
    )
  
}