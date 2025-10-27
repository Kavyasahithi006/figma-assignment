import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1E1E2F] text-gray-400 py-6 mt-10 rounded-t-2xl shadow-inner">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 text-sm">
        <p>© {new Date().getFullYear()} Figma Assign. All rights reserved.</p>

        <div className="flex gap-5 mt-3 md:mt-0">
          <a
            href="#"
            className="hover:text-purple-400 transition"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-purple-400 transition"
          >
            Terms of Service
          </a>
          <a
            href="#home"
            className="hover:text-purple-400 transition"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
