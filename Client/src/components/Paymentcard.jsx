import { useState } from "react";
import { useCart } from "../Cartprovider"
import { useNavigate } from "react-router-dom";
import {toast} from 'react-hot-toast';
export default function Paycard(){
   const {cart,setCart}=useCart();
   const subtotal=(cart||[]).reduce((acc,item)=>acc+item.price*item.quantity,0);
   const allitem=(cart||[]).length;
   const navigate=useNavigate();

   const [email,setEmail]=useState("");
   const [name,setName]=useState("");
  
   const clicksubmit=async(e)=>{
        e.preventDefault();
        const url="http://localhost:3000/api/checkout"
        const response=await fetch(url,{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body:JSON.stringify({email,name})
        })

        if(!response.ok){
          const res=await response.json();
          toast.error(res.message);
        }
        else{
          toast.success('Order received succesfully!')
          setCart([])
           navigate("/")
        }
    }
    return (
   <div className="bg-gray-100 rounded-md p-4 h-max">
    <form onSubmit={clicksubmit}>
        <div>
            <h3 className="text-base text-slate-900 font-semibold mb-4">Enter Details</h3>
            <div className="space-y-3">
            <div className="relative flex items-center">
            <input type="text" placeholder="Full Name" onChange={(e)=>setName(e.target.value)}
            className="px-4 py-2.5 bg-white text-slate-900 rounded-md w-full text-sm border-b border-gray-200 pr-10 focus:border-gray-800 outline-none" required/>
            <svg xmlns="http://www.w3.org/2000/svg" fill="#bbb" stroke="#bbb" className="w-4 h-4 absolute right-4"
            viewBox="0 0 24 24">
                <circle cx="10" cy="7" r="6" data-original="#000000"></circle>
                <path
                d="M14 15H6a5 5 0 0 0-5 5 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 5 5 0 0 0-5-5zm8-4h-2.59l.3-.29a1 1 0 0 0-1.42-1.42l-2 2a1 1 0 0 0 0 1.42l2 2a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42l-.3-.29H22a1 1 0 0 0 0-2z"
                data-original="#000000"></path>
                </svg>
                </div>

                <div className="relative flex items-center">
                    <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}
                        className="px-4 py-2.5 bg-white text-slate-900 rounded-md w-full text-sm border-b border-gray-200 pr-10 focus:border-gray-800 outline-none" required/>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="#bbb" stroke="#bbb" className="w-4 h-4 absolute right-4"
                        viewBox="0 0 682.667 682.667">
                        <defs>
                            <clipPath id="a" clipPathUnits="userSpaceOnUse">
                                <path d="M0 512h512V0H0Z" data-original="#000000"></path>
                            </clipPath>
                        </defs>
                        <g clipPath="url(#a)" transform="matrix(1.33 0 0 -1.33 0 682.667)">
                            <path fill="none" strokeMiterlimit="10" strokeWidth="40"
                                d="M452 444H60c-22.091 0-40-17.909-40-40v-39.446l212.127-157.782c14.17-10.54 33.576-10.54 47.746 0L492 364.554V404c0 22.091-17.909 40-40 40Z"
                                data-original="#000000"></path>
                            <path
                                d="M472 274.9V107.999c0-11.027-8.972-20-20-20H60c-11.028 0-20 8.973-20 20V274.9L0 304.652V107.999c0-33.084 26.916-60 60-60h392c33.084 0 60 26.916 60 60v196.653Z"
                                data-original="#000000"></path>
                        </g>
                    </svg>
                </div>
                          </div>
                      </div>
                 

                  <ul className="text-slate-500 font-medium mt-6 space-y-4">
                      <li className="flex flex-wrap gap-4 text-sm">Subtotal<span className="ml-auto font-semibold text-slate-900">${subtotal}</span></li>
                      <li className="flex flex-wrap gap-4 text-sm">Items<span className="ml-auto font-semibold text-slate-900">{allitem}</span></li>
                      <li className="flex flex-wrap gap-4 text-sm">Tax <span className="ml-auto font-semibold text-slate-900">0%</span></li>
                      <hr className="border-gray-300" />
                      <li className="flex flex-wrap gap-4 text-sm text-slate-900">Total <span className="ml-auto font-semibold">{subtotal}</span></li>
                  </ul>

                  <div className="mt-8 space-y-3">
                      <button type="submit"  className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-gray-800 hover:bg-gray-900 text-white rounded-md cursor-pointer">Checkout</button>
                      <button type="button" onClick={()=>navigate("/")}className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-transparent text-slate-900 border border-gray-300 rounded-md cursor-pointer">Continue Shopping  </button>
                  </div>
                   </form>
     </div>
    )
}