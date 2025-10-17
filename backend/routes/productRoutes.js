import express from "express";
import multer from "multer";
import Product from "../models/Product.js";
import path from "path";

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// @POST /api/products — Add new product
router.post("/", upload.array("images", 3), async (req, res) => {
  try {
    const { name, price, category, size, cod } = req.body;
    const images = req.files.map((file) => file.filename);

    const newProduct = new Product({
      name,
      price,
      category,
      size,
      cod,
      images,
    });

    await newProduct.save();
    res.status(201).json({ message: "✅ Product Added", product: newProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding product" });
  }
});

// @GET /api/products — Fetch all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

export default router;
