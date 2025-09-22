"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-10">Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/home1.jpg" alt="Remote Work" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Work remotely with flexibility and independence.</p>
        </div>
        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/home2.jpg" alt="Freelancing" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Freelancing lets you connect with clients worldwide.</p>
        </div>
        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/home3.jpg" alt="Global Opportunities" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Online work provides endless global opportunities.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
