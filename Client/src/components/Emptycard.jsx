import { useNavigate } from "react-router-dom"
export default function Emptycart(){
   const navigate=useNavigate();
    return(
        <div className="w-full flex flex-col justify-center items-center p-8">
          <div className="bg-white flex flex-col justify-center items-center shadow-xl p-8 h-96">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
          </svg>
           <h1 className="mt-8 text-4xl">Your cart is Empty</h1>
           <p className="mb-8 mt-3 text-xl">Buy something to make me happy :)</p>
           <button className="p-2 bg-blue-500 text-white rounded-xl cursor-pointer" onClick={()=>navigate("/")}>continue shopping</button>
          </div>
        </div>
    )
}