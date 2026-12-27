import Order from '../models/order.model.js';
import Product from '../models/product.model.js';

// Body: { "items": [ { "product": "<id>", "quantity": 2 } ] }
export const create = async (req, res) => {
  const items = req.body?.items;
  const valid =
    Array.isArray(items) &&
    items.length > 0 &&
    items.every((i) => i && Number.isInteger(i.quantity) && i.quantity > 0);
  if (!valid) return res.status(400).json({ message: 'Send items with a whole quantity above 0' });

  const orderItems = [];
  let total = 0;
  // Give the stock back if the order fails
  const restoreStock = () =>
    Promise.all(
      orderItems.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.quantity } }))
    );

  try {
    for (const { product: id, quantity } of items) {
      // Check and reduce stock in one step
      const product = await Product.findOneAndUpdate(
        { _id: id, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { returnDocument: 'after' }
      );
      if (!product) {
        await restoreStock();
        return res.status(400).json({ message: `Product ${id} is missing or out of stock` });
      }
      // The price comes from the database, never from the client
      orderItems.push({ product: product._id, quantity, price: product.price });
      total += product.price * quantity;
    }

    const order = await Order.create({ user: req.user._id, items: orderItems, total });
    res.status(201).json(order);
  } catch (error) {
    await restoreStock();
    throw error;
  }
};

export const getMine = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name');
  res.json(orders);
};
