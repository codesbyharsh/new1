import { useState } from "react";

export default function ProductForm() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Men",
    size: "",
    cod: "Yes",
    images: [],
  });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 3);
    setForm({ ...form, images: files });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Added:", form);
    alert("✅ Product added (check console)");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Product Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="block font-medium mb-1">Price (₹)</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border rounded-md p-2"
          >
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>

        {/* Sizes */}
        <div>
          <label className="block font-medium mb-1">Available Sizes</label>
          <div className="flex flex-wrap gap-3">
            {["XS", "S", "M", "L", "XL", "XXL", "NA"].map((s) => (
              <label key={s} className="flex items-center gap-1">
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={form.size === s}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                />
                {s}
              </label>
            ))}
          </div>
        </div>

        {/* COD */}
        <div>
          <label className="block font-medium mb-1">COD Available</label>
          <div className="flex gap-5">
            {["Yes", "No"].map((opt) => (
              <label key={opt} className="flex items-center gap-1">
                <input
                  type="radio"
                  name="cod"
                  value={opt}
                  checked={form.cod === opt}
                  onChange={(e) => setForm({ ...form, cod: e.target.value })}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Images */}
        <div>
          <label className="block font-medium mb-1">Upload Images (max 3)</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-md p-2"
          />
          <div className="flex gap-3 mt-3">
            {form.images.map((file, i) => (
              <img
                key={i}
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-20 h-20 object-cover rounded-md border"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
