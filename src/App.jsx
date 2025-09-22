// src/App.jsx

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PaperAndBoard from "./components/PaperAndBoard";
import Footer from './components/Footer';
import AboutUs from './components/AboutUS';
import WhyChooseUs from "./components/whyChooseUs";
import ContactForm from "./components/ContactForm";


const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("home"); // default to home

  return (
    <>
      <Navbar setSelectedCategory={setSelectedCategory} />
      <main className="mt-16">
        {selectedCategory === "home" && <Hero />}
        {selectedCategory === "Paper & Paper Board" && <PaperAndBoard />}
        {/* Agar baad me aur categories banayenge to yaha add kar dena */}
      </main>
      <AboutUs/>
      <WhyChooseUs/>
       <ContactForm/>
      <Footer/>
    </>
  );
};

export default App;
