import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const images = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg",
];

const Hero = () => {
  return (
    <div className="relative">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="w-full"
        style={{ height: "calc(100vh - 64px)", marginTop: "64px" }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${src})` }}
            >
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center px-4">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  Premium Kraft & Plastic Solutions
                </h1>
                <p className="text-md md:text-lg max-w-xl mb-6">
                  High quality materials for your packaging and industrial
                  needs.
                </p>
                <button className="bg-[#BF2A61] hover:bg-[#E49133] text-white px-6 py-3 rounded-md font-medium transition">
                  Explore Products
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>
        {`
          .swiper-pagination-bullet {
            background: rgba(255, 255, 255, 0.5);
            opacity: 1;
          }
          .swiper-pagination-bullet-active {
            background: #BF2A61;
          }
        `}
      </style>
    </div>
  );
};

export default Hero;
