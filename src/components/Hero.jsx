import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#211C84] to-[#4D55CC] text-white px-6"
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold mb-4"
      >
        Welcome to <span className="text-[#B5A8D5]">Figma Assign</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-lg md:text-xl max-w-2xl"
      >
        A simple and elegant React + Tailwind project inspired by Figma design.
        Explore smooth animations, image gallery, and a modern layout.
      </motion.p>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
        className="mt-8 px-6 py-3 bg-white text-[#211C84] font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition"
        onClick={() =>
          document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Explore Gallery
      </motion.button>
    </section>
  );
};

export default Hero;
