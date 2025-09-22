// src/components/PaperAndBoard.jsx

import React from "react";
import productsData from "../products.json";
import ProductCard from "./ProductCard";

const PaperAndBoard = () => {
  const products = productsData.paperAndBoard || [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Paper & Paper Board</h2>
      <div className="flex flex-wrap justify-center">
        {products.map((product, idx) => (
          <ProductCard key={idx} product={product} />
        ))}
      </div>
    </section>
  );
};

export default PaperAndBoard;
