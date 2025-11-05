import express from "express";
import FoodItem from "../models/FoodItem.js";

const router = express.Router();

// Add food item
router.post("/add", async (req, res) => {
  const { name, price } = req.body;
  const item = new FoodItem({ name, price });
  await item.save();
  res.json(item);
});

// Get all food items
router.get("/", async (req, res) => {
  const items = await FoodItem.find();
  res.json(items);
});

export default router;
