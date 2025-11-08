import Navbar from "./components/Navbar"
import { Outlet } from "react-router-dom"
export default function Layout(){
    return (
    <div className="w-screen">
    <Navbar/> 
    <div className="pt-20">  
        <Outlet />
      </div>
   </div>
    )
  
}