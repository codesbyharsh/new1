import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ["Men", "Women", "Kids"], required: true },
  size: { type: String, enum: ["XS", "S", "M", "L", "XL", "XXL", "NA"], required: true },
  cod: { type: String, enum: ["Yes", "No"], required: true },
  images: [String], // store filenames
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
export default Product;
