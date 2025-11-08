import Itemcard from "./Itemcard";
export default function Clothes({items}){
    console.log("error spotted")
    console.log(items);
    return (
    <div className='w-screen grid grid-cols-4 gap-8 p-4 '>
      {
        items.map((prd,idx)=><Itemcard key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg col-span-1" imageUrl={prd.images[0]} price={prd.price} productName={prd.title} id={prd.id}/>)
      }
    </div>
    )
}