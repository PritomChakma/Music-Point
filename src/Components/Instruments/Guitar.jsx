import React from "react";

const Guitar = () => {
  return (
    <div
      className="h-[90vh] bg-cover bg-center flex items-center px-6 "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1400&q=80')",
      }}
    >
      <div className="max-w-xl bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Find Your Perfect  
          <span className="text-blue-600"> Guitar</span>
        </h1>

        <p className="mt-4 text-gray-700 text-lg">
          Explore premium acoustic & electric guitars crafted for warm tones,
          smooth playability, and professional performance.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 duration-300">
            Shop Now
          </button>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white duration-300">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Guitar;
