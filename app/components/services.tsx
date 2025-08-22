import { FaTruck, FaCogs, FaCheckCircle } from "react-icons/fa";

export default function Services() {
  return (
    <section className="py-16 bg-white" id="services">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Service 1 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="flex items-center justify-center w-14 h-14 bg-blue-100 text-blue-600 rounded-full mb-4">
              <FaTruck size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              We ensure timely delivery of construction materials straight to
              your site, no delays.
            </p>
          </div>

          {/* Service 2 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="flex items-center justify-center w-14 h-14 bg-green-100 text-green-600 rounded-full mb-4">
              <FaCogs size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Quality Materials
            </h3>
            <p className="text-gray-600">
              All our products are sourced from trusted suppliers and meet
              industry standards.
            </p>
          </div>

          {/* Service 3 */}
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="flex items-center justify-center w-14 h-14 bg-yellow-100 text-yellow-600 rounded-full mb-4">
              <FaCheckCircle size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Customer Support
            </h3>
            <p className="text-gray-600">
              Our team is available to assist with orders, inquiries, and
              after-sales support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}