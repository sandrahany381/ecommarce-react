"use client";

import Link from "next/link";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    description: "Get 20% off your first order",
    button: "Shop Now",
    buttonLink: "/shop",
    secondButton: "View Deals",
    secondButtonLink: "/shop?offer=deals",
  },
  {
    title: "Premium Quality Guaranteed",
    description: "Fresh from farm to your table",
    button: "Shop Now",
    buttonLink: "/shop",
    secondButton: "Learn More",
    secondButtonLink: "/about",
  },
  {
    title: "Fast & Free Delivery",
    description: "Same day delivery available",
    button: "Order Now",
    buttonLink: "/shop",
    secondButton: "Delivery Info",
    secondButtonLink: "/shipping",
  },
];

export default function Slider({ image, height = "h-[500px]" }: { image: string; height?: string }) {
  return (
    <Swiper
      modules={[ Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      className={`w-full ${height}`}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.title}>
          <div className="relative flex h-full items-center bg-cover bg-center" style={{ backgroundImage: `url(${image})` }}>
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/95 via-green-600/75 to-green-600/40" />
            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-8 text-white sm:px-12">
              <h2 className="mb-5 max-w-xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{slide.title}</h2>
              <p className="mb-6 text-lg sm:text-xl">{slide.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link href={slide.buttonLink} className="rounded-xl bg-white px-7 py-3.5 font-semibold text-green-700 hover:bg-green-50">{slide.button}</Link>
                <Link href={slide.secondButtonLink} className="rounded-xl border-2 border-white/60 px-7 py-3 font-semibold text-white hover:bg-white/10">{slide.secondButton}</Link>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
