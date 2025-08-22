'use client';

import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <motion.section
      className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center text-white px-4"
      style={{
        backgroundImage: "url('/images/dnk-hero.png')",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, amount: 0.2 }} // Trigger on scroll, not just load
    >
      <div className="text-center max-w-3xl bg-black/40 p-6 rounded-lg">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Quality Construction Materials
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Supplying you with the best cement, bricks, steel rods, and more.
        </p>
        <a
          href="#products"
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded transition duration-300"
        >
          Browse Products
        </a>
      </div>
    </motion.section>
  );
};

export default Hero;