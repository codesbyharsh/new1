const dummyProducts = [
  {
    id: 1,
    name: "Men’s Denim Jacket",
    price: 1299,
    category: "Men",
    size: "L",
    cod: "Yes",
    img: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Women’s Kurti",
    price: 899,
    category: "Women",
    size: "M",
    cod: "No",
    img: "",
  },
  {
    id: 3,
    name: "Kids T-Shirt",
    price: 499,
    category: "Kids",
    size: "S",
    cod: "Yes",
    img: "https://via.placeholder.com/150",
  },
];

export default function ProductList() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {dummyProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition"
          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-gray-600">₹{p.price}</p>
            <p className="text-sm text-gray-500">
              {p.category} • Size: {p.size} • COD: {p.cod}
            </p>
            <div className="flex justify-end gap-2 mt-3">
              <button className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500">
                Edit
              </button>
              <button className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
