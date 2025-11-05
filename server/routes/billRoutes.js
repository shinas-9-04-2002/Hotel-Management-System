import express from "express";
import PDFDocument from "pdfkit";
import Order from "../models/Order.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/download/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("waiterId", "username");
    if (!order) return res.status(404).json({ message: "Order not found" });

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Table-${order.tableNumber}-Bill.pdf`
    );

    doc.pipe(res);

    doc.fontSize(22).text("Hotel Bill", { align: "center", });
    doc.moveDown();
    doc.fontSize(14).text(`Table No: ${order.tableNumber}`);
    doc.text(`Waiter: ${order.waiterId.username}`);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`);
    doc.moveDown();

    doc.fontSize(16).text("Items:");
    doc.moveDown(0.5);
    order.items.forEach((item, i) => {
      doc.fontSize(12).text(`${i + 1}. ${item.name} x${item.quantity} =${item.price * item.quantity}`);
    });

    doc.moveDown();
    doc.fontSize(16).text(`Total Amount: ${order.totalAmount} Rupees`, { align: "right" });
    doc.moveDown(0.5);
    doc.moveDown(0.5);
    doc.fontSize(22).text("Thank You! visit again..", { align: "center", });

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error generating bill" });
  }
});

export default router;
