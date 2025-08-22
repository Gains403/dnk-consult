export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800">
              Get in Touch
            </h3>
            <p className="text-gray-600">
              Have questions or need assistance? Reach out to us and we’ll
              respond as soon as possible.
            </p>

            <div>
              <p className="font-medium text-gray-800">📍 Address</p>
              <p className="text-gray-600">123 Construction Lane, Lagos, Nigeria</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">📞 Phone</p>
              <p className="text-gray-600">+234 800 123 4567</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">✉️ Email</p>
              <p className="text-gray-600">info@yourcompany.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-white p-6 rounded-xl shadow-md space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                placeholder="Write your message..."
                rows={5}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}