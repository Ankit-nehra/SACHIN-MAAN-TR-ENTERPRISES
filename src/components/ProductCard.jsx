// src/components/ProductCard.jsx
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ProductCard = ({ product }) => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      className="bg-white shadow-lg rounded-lg p-6 m-4 max-w-xs flex flex-col items-center"
    >
      <img
        src={`/${product.image}`}

        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">{product.name}</h3>
      <p className="text-gray-600 text-sm text-center flex-grow">{product.description}</p>
      <div className="mt-4 flex gap-4 w-full">
        <button
          onClick={() => alert('Contact us about ' + product.name)}
          className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Contact Us
        </button>
        <button
          onClick={() => alert('Order placed for ' + product.name)}
          className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
