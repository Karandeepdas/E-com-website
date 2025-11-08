import express from "express";
import cartController from "../controllers/cartController.js";
const {getCart,addItem,delItem}=cartController
const router=express.Router();

router.get('/cart',getCart);
router.post('/cart',addItem);
router.delete('/cart/:id',delItem);

export default router