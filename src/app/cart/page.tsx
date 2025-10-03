export default function Cart() {
  // Future: Cart items کو Context یا API سے لایا جا سکتا ہے
  const cartItems = [
    { id: 1, name: "SmartWatch.jpeg", price: "$49.99", qty: 1 },
    { id: 2, name: "Wireless Headphones", price: "$79.99", qty: 2 },
  ];

  return (
    <section className="py-16">
      <h1 className="text-4xl font-bold text-purple-700 mb-8 text-center">Your Cart</h1>
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        {cartItems.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between items-center py-4">
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-600">{item.qty} × {item.price}</p>
                </div>
                <p className="font-bold text-purple-700">{item.price}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        )}

        <div className="mt-6 text-right">
          <a
            href="/checkout"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition"
          >
            Proceed to Checkout
          </a>
        </div>
      </div>
    </section>
  );
}
