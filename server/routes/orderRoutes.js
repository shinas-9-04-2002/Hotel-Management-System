import express from "express";
import Order from "../models/Order.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Waiter adds a new order
router.post("/add", auth, async (req, res) => {
  try {
    const { tableNumber, items } = req.body;
    const totalAmount = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const order = new Order({
      tableNumber,
      waiterId: req.user.id,
      items,
      totalAmount
    });

    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error adding order" });
  }
});

// Billing can view all orders
router.get("/", auth, async (req, res) => {
  const orders = await Order.find()
    .populate("waiterId", "username")
    .sort({ createdAt: -1 });
  res.json(orders);
});

// Mark order as completed
router.put("/:id/complete", auth, async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: "completed" },
    { new: true }
  );
  res.json(order);
});

export default router;
