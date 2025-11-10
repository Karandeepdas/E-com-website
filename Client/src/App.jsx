import { useState,useEffect} from 'react'
import Layout from './Layout';
import './App.css';
import Clothes from './components/Clothes';
import { Route ,Routes} from 'react-router-dom';
import Cart from './components/Cart';
import { CartProvider } from './Cartprovider';

function App() {
  const [items,setItems]=useState([]);
  const [clothes,setClolthes]=useState([]);
  const [electronic,setElectronic]=useState([]);
  const [shoes,setShoes]=useState([]);
  const [furnisher,setFurnisher]=useState([]);
  const [miscellaneous,setMiscellaneous]=useState([]);
  useEffect(()=>{
    const fetchdata=async()=>{
      const response=await fetch('https://api.escuelajs.co/api/v1/products');
      if(response.ok){
        const res=await response.json();
        setItems(res);
      }
    }
    fetchdata();
  },[])
useEffect(()=>{
  setClolthes(items.filter((obj)=>obj.category?.name=="Clothes"));
  setElectronic(items.filter((obj)=>(obj.category?.name=="Electronics")||(obj.category?.name=="Electr")));
  setMiscellaneous(items.filter((obj)=>obj.category?.name=="Miscellaneous"));
  setShoes(items.filter((obj)=>obj.category?.name=="Shoes"));
  setFurnisher(items.filter((obj)=>obj.category?.name=="Furniture"));
},[items])

  return (
    <>
     <CartProvider>
     <Routes>
      <Route path="/" element={<Layout/>}>
      <Route index element={<Clothes items={shoes}/>}/>
      <Route path='/shoes' element={<Clothes items={shoes}/>}/>
      <Route path="/clothes" element={<Clothes items={clothes}/>}/>
      <Route path='/electronics' element={<Clothes items={electronic}/>}></Route>
       <Route path='/furniture' element={<Clothes items={furnisher}/>}></Route>
      <Route path="/miscellaneous" element={<Clothes items={miscellaneous}/>}></Route>
      <Route path="/cart" element={<Cart/>}/>
      </Route>
     </Routes>
     </CartProvider>
    </>
  )
}

export default App
