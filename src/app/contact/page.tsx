"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-bold text-purple-700 mb-10">Contact for Online Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-purple-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/contact1.jpg" alt="Support" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Reach us for guidance on starting your journey.</p>
        </div>
        <div className="bg-purple-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/contact2.jpg" alt="Collaboration" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Collaborate with us on exciting online projects.</p>
        </div>
        <div className="bg-purple-50 rounded-2xl shadow-lg p-5 hover:shadow-xl transition">
          <img src="/contact3.jpg" alt="Networking" className="rounded-lg mb-3 w-full h-48 object-cover" />
          <p className="text-gray-700">Expand your network through online connections.</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
