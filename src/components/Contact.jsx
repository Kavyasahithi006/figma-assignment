import React from "react";

const Contact = () => {
  return (
    <div className="bg-[#1E1E2F] p-6 rounded-2xl shadow-xl mt-8 w-full max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded-lg bg-[#2D2D3A] text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded-lg bg-[#2D2D3A] text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="p-3 rounded-lg bg-[#2D2D3A] text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
