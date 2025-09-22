// src/components/AboutUs.jsx

import React from 'react';

const AboutUs = () => {
  return (
    <section className="bg-white py-16 px-4" id="about">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Image */}
        <div className="md:w-1/2 w-full">
          <img
            src="assets/owner.png" // Make sure this path is correct
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-md object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">About Us</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We are a leading supplier of high-quality paper, films, adhesives, and packaging solutions. 
            With years of industry experience, we are committed to delivering excellence, sustainability, 
            and innovation in every product we offer.
          </p>
          <p className="text-gray-600 text-lg mt-4">
            Our team of experts works closely with clients to understand their needs and provide 
            customized solutions that enhance efficiency and product presentation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
