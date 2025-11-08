import mongoose from "mongoose";
const orderschmea=new mongoose.Schema({
    name:String,
    email:String,
    items:[{productId : Number, name:String, price:Number, quantity:Number,image:String}],
    totalPrice:Number
},{timestamps:true})

const Orders=mongoose.model('orders',orderschmea);
export default Orders;