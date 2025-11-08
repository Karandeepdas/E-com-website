import Orders from "../models/Order.js";
import Cart from "../models/Cart.js";

const checkout = async (req, res) => {
  try {
    const { name, email } = req.body;

    const cart = await Cart.findOne();
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    const total = cart.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const newOrder = await Orders.create({
      name,
      email,
      items: cart.items,
      total,
    });
    cart.items = [];
    await cart.save();
    res.status(201).json({
      message: "Order placed successfully",
      receipt: {
        orderId: newOrder._id,
        total,
        timestamp: newOrder.createdAt,
      },
    });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default checkout;
