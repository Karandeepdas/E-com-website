import mongoose from "mongoose";

const cartschema=new mongoose.Schema({
   items:[{productId:Number,name:String,price:Number,quantity:Number,image:String}]
})
const Cart=mongoose.model('cart',cartschema);
export default Cart;