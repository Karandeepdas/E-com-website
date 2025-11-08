import { useCart } from "../Cartprovider";
import {toast} from "react-hot-toast";
import fallback from "../assets/fallback.jpg"
export default function Itemcard({className,productName,imageUrl,price,id,des}){
  const {setCart}=useCart();
   const addToCart = async () => {
    try {
      const url = "http://localhost:3000/api/cart"; 
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, name:productName, price, quantity: 1 ,image:imageUrl}),
      });

      if (!response.ok) throw new Error("Failed to add item");

      const res = await response.json();
      setCart(res.items); 
      toast.success("add to cart")
    } catch (err) {
      toast.error(err)
    } 
  };
    return (
     <div className={`${className} relative h-[32rem]`}>
       <div className="relative">
        <img className="w-full" src={`${imageUrl}`} onError={(e) => (e.target.src = fallback)} alt="Product Image"/>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium mb-2">{productName}</h3>
        <p className="text-gray-600 text-sm mb-4">{des.slice(0,45)}...</p>
        <div className="flex items-center justify-between">
            <span className="absolute bottom-2 left-2 font-bold text-lg">{price}$</span>
            <button onClick={addToCart} className="absolute bottom-2 right-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
             Add to cart 
            </button>
         </div>
      </div>
     </div>

    )
}

