'use client';

import { motion } from "framer-motion";


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // delay between children animations
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }} // triggers on scroll
      >
        {/* Text Section */}
        <motion.div variants={childVariants}>
          <h2 className="text-4xl font-bold mb-4 text-gray-800">About Us</h2>
          <p className="text-lg text-gray-600 mb-4">
            Welcome to <span className="font-semibold">Our Store</span>, where
            quality meets affordability. We bring you the finest products
            sourced from trusted suppliers around the world.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Our mission is simple: to make your shopping experience effortless
            and enjoyable. Whether online or in-store, we put our customers
            first every step of the way.
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
            Learn More
          </button>
        </motion.div>

        {/* Image Section */}
        <motion.div
          variants={childVariants}
          className="flex justify-center md:justify-end"
        >
          <img
            src="/images/dnk-banner.jpeg"
            alt="About us"
            className="rounded-lg shadow-lg max-w-full h-auto"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}