// src/components/Footer.jsx

import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4">About Us</h2>
          <p className="text-sm text-gray-300">
            We are a trusted supplier of industrial and packaging materials, delivering quality and innovation to our clients across various sectors.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">Products</a></li>
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <p className="text-sm text-gray-300">Email: info@yourcompany.com</p>
          <p className="text-sm text-gray-300">Phone: +91 9876543210</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white text-gray-400"><FaFacebook size={20} /></a>
            <a href="#" className="hover:text-white text-gray-400"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-white text-gray-400"><FaLinkedin size={20} /></a>
            <a href="#" className="hover:text-white text-gray-400"><FaEnvelope size={20} /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} TR ENTERPRISES. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
