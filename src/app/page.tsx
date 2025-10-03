type Product = {
  id: number;
  name: string;
  price: string;
  image: string;
};

const products: Product[] = [
  { id: 1, name: "Smart Watch", price: "$49.99", image: "/product1.jpg" },
  { id: 2, name: "Wireless Headphones", price: "$79.99", image: "/product2.jpg" },
  { id: 3, name: "Gaming Mouse", price: "$29.99", image: "/product3.jpg" },
];

export default function Home() {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center text-purple-700 mb-10">
        Featured Products
      </h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-lg text-gray-700 mb-4">{product.price}</p>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-purple-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
