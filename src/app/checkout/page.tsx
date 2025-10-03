export default function Checkout() {
  return (
    <section className="py-16">
      <h1 className="text-4xl font-bold text-purple-700 mb-8 text-center">Checkout</h1>
      <form className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg space-y-6">
        
        <div>
          <label className="block text-left font-semibold mb-2">Full Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-3 rounded-lg"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-left font-semibold mb-2">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 p-3 rounded-lg"
            placeholder="example@email.com"
          />
        </div>

        <div>
          <label className="block text-left font-semibold mb-2">Address</label>
          <textarea
            className="w-full border border-gray-300 p-3 rounded-lg"
            placeholder="123 Main Street, City, Country"
          ></textarea>
        </div>

        <div>
          <label className="block text-left font-semibold mb-2">Payment Method</label>
          <select className="w-full border border-gray-300 p-3 rounded-lg">
            <option>Credit Card</option>
            <option>Cash on Delivery</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-lg shadow-md hover:bg-purple-700 transition"
        >
          Place Order
        </button>
      </form>
    </section>
  );
}
