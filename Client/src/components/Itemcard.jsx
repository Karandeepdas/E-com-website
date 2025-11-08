import { useCart } from "../Cartprovider";
export default function Itemcard({className,productName,imageUrl,price,id}){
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
    } catch (err) {
      console.error("Error adding to cart:", err);
    } 
  };
    return (
     <div class={`${className}`}>
       <div class="relative">
        <img class="w-full" src={`${imageUrl}`} alt="Product Image"/>
      </div>
      <div class="p-4">
        <h3 class="text-lg font-medium mb-2">{productName}</h3>
        <p class="text-gray-600 text-sm mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vitae ante
            vel eros fermentum faucibus sit amet euismod lorem.</p>
        <div class="flex items-center justify-between">
            <span class="font-bold text-lg">{price}</span>
            <button onClick={addToCart} class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
             Add to cart 
            </button>
         </div>
      </div>
     </div>

    )
}

