import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center bg-[#1E1E2F] text-center px-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold mb-6 text-[#B5A8D5]"
      >
        About This Project
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-lg max-w-2xl text-gray-300 leading-relaxed"
      >
        This project is a front-end design inspired by Figma — built using
        <span className="text-white font-semibold"> React</span> and
        <span className="text-white font-semibold"> Tailwind CSS</span>.
        It showcases smooth animations, a responsive layout, and an interactive
        image gallery. The goal is to practice modern UI design principles with
        simple, reusable React components.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl"
      >
        <div className="bg-[#2D2D3A] p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2 text-[#B5A8D5]">🎨 UI Design</h3>
          <p className="text-gray-300">Clean and modern interface crafted for readability and aesthetics.</p>
        </div>

        <div className="bg-[#2D2D3A] p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2 text-[#B5A8D5]">⚛️ React</h3>
          <p className="text-gray-300">Built with reusable React components and smooth animations.</p>
        </div>

        <div className="bg-[#2D2D3A] p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2 text-[#B5A8D5]">💡 Tailwind</h3>
          <p className="text-gray-300">Styled entirely with Tailwind CSS for speed and flexibility.</p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
