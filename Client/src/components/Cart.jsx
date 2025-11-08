import Paycard from "./Paymentcard";
import { useCart } from "../Cartprovider";
import Minicard from "./Minicard";
import Emptycart from "./Emptycard";
export default function Cart() {
  const { cart } = useCart();
  return ( 
    ((cart.length==0)?<Emptycart/>:
    <div className="max-w-5xl max-lg:max-w-2xl mx-auto bg-white p-4">
      <div className="border-b border-gray-300 pb-4">
        <h2 className="text-slate-900 text-2xl font-semibold">Shopping Cart</h2>
        <p className="text-sm text-slate-600 mt-2">
          Review the popular and trending items in your cart.
        </p>
      </div>
      <div className="mt-12 flex gap-10">
        <div className="flex-1 max-h-[600px] overflow-y-auto space-y-4 pr-4">
           {
             cart.map((item,idx)=><Minicard key={idx} name={item.name} price={item.price} imageUrl={item.image} quantity={item.quantity} id={item.productId}/>)
           }
        </div>
        <div className="w-80 flex-shrink-0">
          <Paycard />
        </div>
      </div>
    </div>)
  );
}
