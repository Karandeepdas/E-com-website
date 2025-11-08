import Cart from "../models/Cart.js";

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne();

    if (!cart) {
      return res.status(200).json({ items: [], total: 0 });
    }

    const total = cart.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    res.status(200).json({ items: cart.items, total });
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


const addItem = async (req, res) => {
  try {
    const { productId, name, price, quantity,image} = req.body;

    let cart = await Cart.findOne();
    if (!cart) {
      cart = new Cart({ items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.productId === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      if (existingItem.quantity <= 0) {
        cart.items = cart.items.filter(
          (item) => item.productId !== productId
        );
      }
    } else if (quantity > 0) {
      cart.items.push({ productId, name, price, quantity,image});
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error adding/updating item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


const delItem = async (req, res) => {
  try {
    const { id } = req.params;
    let cart = await Cart.findOne();

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.productId != id);

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error deleting item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default { getCart, addItem, delItem };
