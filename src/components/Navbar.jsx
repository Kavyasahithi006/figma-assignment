import React from "react";

const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-[#1B1B2F] shadow-md fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold text-[#7A73D1]">Figma Assign</h1>

      <div className="flex gap-6 text-gray-300 font-medium">
        <button onClick={() => scrollToSection("home")} className="hover:text-white transition">
          Home
        </button>
        <button onClick={() => scrollToSection("about")} className="hover:text-white transition">
          About
        </button>
        <button onClick={() => scrollToSection("gallery")} className="hover:text-white transition">
          Gallery
        </button>
        <button onClick={() => scrollToSection("contact")} className="hover:text-white transition">
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
