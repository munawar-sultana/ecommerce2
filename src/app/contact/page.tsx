export default function Contact() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        Have questions? Reach us via email.
      </p>
      <a
        href="mailto:store@example.com"
        className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition"
      >
        Send Email
      </a>
    </section>
  );
}
