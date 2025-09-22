"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-10">About Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-green-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/about1.jpg" alt="Skills" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Develop your digital skills to succeed online.</p>
        </div>
        <div className="bg-green-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/about2.jpg" alt="Learning" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Continuous learning is the key to online growth.</p>
        </div>
        <div className="bg-green-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/about3.jpg" alt="Future" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Online work is shaping the future of employment.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
