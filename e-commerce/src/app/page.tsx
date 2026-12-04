import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Slider from "./_components/Slider/Slider";
import supermarket from "../assets/images/supermarket.png";
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset } from "react-icons/fa";

import Link from "next/link";
import { FaArrowRight, FaFire, FaStar } from "react-icons/fa";
import { lazy, Suspense } from "react";



const LazyHomeCategory = lazy(() => import("./_components/HomeCategory/HomeCategory"));

export default function Home() {
  return (
    <>
      <Slider image={supermarket.src} />


      <section className="bg-gray-50 px-5 py-10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-500">
              <FaTruck />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Free Shipping</h2>
              <p className="text-sm text-gray-500">On orders over 500 EGP</p>
            </div>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-500">
              <FaShieldAlt />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Secure Payment</h2>
              <p className="text-sm text-gray-500">100% secure transactions</p>
            </div>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-orange-50 text-2xl text-orange-500">
              <FaUndo />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Easy Returns</h2>
              <p className="text-sm text-gray-500">14-day return policy</p>
            </div>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-purple-50 text-2xl text-purple-500">
              <FaHeadset />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">24/7 Support</h2>
              <p className="text-sm text-gray-500">Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>


     <Suspense fallback={<div className="text-center py-10">Loading categories...</div>}>

     <LazyHomeCategory />

     </Suspense>


      <section className="grid grid-cols-1 gap-6 px-5 py-10 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 to-emerald-700 p-8 text-white">
          <span className="rounded-full bg-white/20 px-4 py-2">
            <FaFire className="mr-2 inline text-orange-300" />
            Deal of the Day
          </span>
          <h2 className="mt-5 text-3xl font-bold">Fresh Organic Fruits</h2>
          <p className="mt-2">Get up to 40% off on selected organic fruits</p>
          <p className="mt-5 text-4xl font-bold">40% OFF</p>
          <p className="mt-1">Use code: <strong>ORGANIC40</strong></p>
          <Link href="/shop" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-semibold text-emerald-700">
            Shop Now <FaArrowRight />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-400 to-rose-500 p-8 text-white">
          <span className="rounded-full bg-white/20 px-4 py-2">
            <FaStar className="mr-2 inline text-yellow-200" />
            New Arrivals
          </span>
          <h2 className="mt-5 text-3xl font-bold">Exotic Vegetables</h2>
          <p className="mt-2">Discover our latest collection of premium vegetables</p>
          <p className="mt-5 text-4xl font-bold">25% OFF</p>
          <p className="mt-1">Use code: <strong>FRESH25</strong></p>
          <Link href="/shop" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-4 font-semibold text-orange-600">
            Explore Now <FaArrowRight />
          </Link>
        </div>
      </section>

      <FeaturedProducts />
    </>
  );
}