import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

const Gallery = () => {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  ]);

  const [newImage, setNewImage] = useState("");
  const [preview, setPreview] = useState("");
  const [showInput, setShowInput] = useState(false);

  const addImage = () => {
    if (newImage.trim()) {
      setImages([...images, newImage]);
      setNewImage("");
      setPreview("");
      setShowInput(false);
    }
  };

  const handleInputChange = (e) => {
    const url = e.target.value;
    setNewImage(url);
    setPreview(url); // Always show preview for any valid link
  };

  const scroll = (direction) => {
    const container = document.getElementById("gallery-container");
    container.scrollBy({ left: direction === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <div className="bg-[#1E1E2F] p-5 rounded-2xl shadow-xl mt-8 w-full max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <button className="bg-[#2D2D3A] text-white px-4 py-2 rounded-xl font-medium">
          Gallery
        </button>
        <button
          onClick={() => setShowInput(!showInput)}
          className="flex items-center gap-2 bg-[#2D2D3A] text-gray-300 px-3 py-2 rounded-xl hover:bg-[#3A3A4A] transition"
        >
          <Plus size={18} /> Add Image
        </button>
      </div>

      {showInput && (
        <div className="bg-[#2D2D3A] p-4 rounded-xl mb-4">
          <input
            type="text"
            value={newImage}
            onChange={handleInputChange}
            placeholder="Paste image URL (Pexels, Unsplash, Google...)"
            className="w-full p-2 rounded-lg bg-[#1E1E2F] text-gray-200 outline-none"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-40 h-40 object-cover rounded-lg mt-3 mx-auto"
            />
          )}
          <button
            onClick={addImage}
            className="mt-3 bg-[#4A4AFF] text-white px-4 py-2 rounded-xl hover:bg-[#5C5CFF] transition w-full"
          >
            Add to Gallery
          </button>
        </div>
      )}

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#2D2D3A] p-2 rounded-full shadow-md hover:bg-[#3A3A4A]"
        >
          <ChevronLeft size={20} className="text-gray-300" />
        </button>

        <div
          id="gallery-container"
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-10"
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="gallery"
              className="w-40 h-40 object-cover rounded-xl shadow-md"
            />
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#2D2D3A] p-2 rounded-full shadow-md hover:bg-[#3A3A4A]"
        >
          <ChevronRight size={20} className="text-gray-300" />
        </button>
      </div>
    </div>
  );
};

export default Gallery;
