import Link from "next/link";
import { FaStar, FaRegStar, FaRegHeart, FaShareAlt, FaCheck, FaTruck, FaUndo, FaShieldAlt, FaBolt, FaBoxOpen, FaEye, FaExchangeAlt, FaPlus } from "react-icons/fa";
import type { Product } from "@/app/_components/FeaturedProducts/FeaturedProducts";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../../../components/ui/carousel";
import AddBtn from "@/app/_components/AddBtn/AddBtn";

export default async function ProductDetails(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  const result = await response.json();
  const product: Product = result.data;

  

  const relatedResponse = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category[in]=${product.category?._id}`
  );
  const relatedResult = await relatedResponse.json();
  const relatedProducts: Product[] = relatedResult.data || [];

  let discount = 0;

  if (product.price && product.priceAfterDiscount) {
    discount = Math.round(
      ((product.price - product.priceAfterDiscount) / product.price) * 100
    );
  }

  return (
    <main className="mx-auto my-4 w-[95%] py-5">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500 md:text-sm">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span>{">"}</span>
        <span>{product.category?.name}</span>
        <span>{">"}</span>
        <span className="max-w-[200px] truncate font-medium text-gray-800 sm:max-w-none">
          {product.title}
        </span>
      </nav>

      <div className="flex flex-col gap-6 lg:flex-row">
        <section className="self-start rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:w-[25%]">
          <div className="mb-3 overflow-hidden rounded-lg bg-gray-50">
            <img
              src={product.imageCover}
              alt={product.title}
              className="h-[420px] w-full object-contain lg:h-[566px]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {product.images?.slice(0, 3).map((image, index) => (
              <div
                key={image}
                className={`h-36 w-1/3 shrink-0 overflow-hidden rounded-md border-2 sm:h-40 ${
                  index === 0 ? "border-green-600" : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="w-full rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-7 lg:w-[75%] lg:p-[30px]">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
              {product.category?.name}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              {product.brand?.name}
            </span>
          </div>

          <h1 className="mb-3 text-2xl font-bold leading-tight text-gray-900 md:text-3xl lg:text-[38px]">
            {product.title}
          </h1>

          <div className="mb-3 flex items-center gap-2">
            <div className="flex text-sm text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                star <= Math.round(product.ratingsAverage || 0)
                  ? <FaStar key={star} />
                  : <FaRegStar key={star} />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.ratingsAverage} ({product.ratingsQuantity} reviews)
            </span>
          </div>

          <div className="mb-3 mt-4">
            {product.priceAfterDiscount ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-3xl font-bold text-gray-900 md:text-[38px]">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-base text-gray-400 line-through">
                  {product.price} EGP
                </span>
                <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                  Save {discount}%
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-gray-800 md:text-[38px]">
                {product.price} EGP
              </span>
            )}
          </div>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {product.quantity > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <hr className="my-7 border-gray-100" />

          <p className="mb-8 whitespace-pre-line text-base text-gray-600 md:text-lg">
            {product.description}
          </p>

          <div className="mb-5">
            <p className="mb-3 text-base font-medium text-gray-700">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex h-16 items-center overflow-hidden rounded-lg border-2 border-gray-200">
                <button type="button" className="px-5 py-4 text-xl text-gray-600 hover:bg-gray-100">-</button>
                <span className="px-7 py-4 text-lg font-semibold text-gray-800">1</span>
                <button type="button" className="px-5 py-4 text-xl text-gray-600 hover:bg-gray-100">+</button>
              </div>
              <span className="text-base text-gray-500">{product.quantity} available</span>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between rounded-xl bg-gray-50 p-5 md:p-6">
            <span className="text-base font-medium text-gray-600 md:text-lg">Total Price:</span>
            <span className="text-2xl font-bold text-green-600 md:text-[30px]">
              {(product.priceAfterDiscount || product.price || 0).toFixed(2)} EGP
            </span>
          </div>

          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <AddBtn
              id={id}
              classes="flex w-full cursor-pointer items-center justify-center rounded-xl bg-green-600 text-xl text-white transition-colors hover:bg-green-700"
              word="Add To Cart"
            />
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-5 text-lg font-medium text-white transition hover:bg-slate-800"
            >
              <FaBolt />
              <span>Buy Now</span>
            </button>
          </div>

          <div className="mb-6 flex gap-3">
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-5 text-base font-medium text-gray-700 hover:border-gray-300"
            >
              <FaRegHeart />
              <span>Add to Wishlist</span>
            </button>
            <button
              type="button"
              className="flex items-center justify-center rounded-xl border border-gray-200 p-4 text-gray-700 hover:border-gray-300"
            >
              <FaShareAlt />
            </button>
          </div>

          <hr className="my-5 border-gray-100" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <FaTruck className="text-2xl text-green-600" />
              <div>
                <p className="font-semibold text-gray-800">Free Delivery</p>
                <p className="text-sm text-gray-500">Orders over 500 EGP</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaUndo className="text-2xl text-green-600" />
              <div>
                <p className="font-semibold text-gray-800">30 Days Return</p>
                <p className="text-sm text-gray-500">Money back</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaShieldAlt className="text-2xl text-green-600" />
              <div>
                <p className="font-semibold text-gray-800">Secure Payment</p>
                <p className="text-sm text-gray-500">100% Protected</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-8 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap border-b border-gray-100 text-base font-medium md:text-lg">
          <button type="button" className="flex items-center gap-2 border-b-2 border-green-600 px-6 py-4 text-green-600">
            <FaBoxOpen />
            <span>Product Details</span>
          </button>
          <button type="button" className="flex items-center gap-2 px-6 py-4 text-gray-500 hover:text-gray-700">
            <FaStar />
            <span>Reviews ({product.ratingsQuantity})</span>
          </button>
          <button type="button" className="flex items-center gap-2 px-6 py-4 text-gray-500 hover:text-gray-700">
            <FaTruck />
            <span>Shipping &amp; Returns</span>
          </button>
        </div>

        <div className="p-6">
          <h2 className="mb-3 text-xl font-bold text-gray-800">About this Product</h2>
          <p className="mb-7 whitespace-pre-line text-base text-gray-600 md:text-lg">
            {product.description}
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-5 md:p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-800">Product Information</h3>
              <div className="space-y-3 text-base">
                <div className="flex justify-between">
                  <span className="text-gray-500">Category</span>
                  <span className="font-semibold text-gray-800">{product.category?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Brand</span>
                  <span className="font-semibold text-gray-800">{product.brand?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Items Sold</span>
                  <span className="font-semibold text-gray-800">{product.sold}+ sold</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-5 md:p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-800">Key Features</h3>
              <ul className="space-y-3 text-base text-gray-600">
                <li className="flex items-center gap-2"><FaCheck className="text-green-600" />Premium Quality Product</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-600" />100% Authentic Guarantee</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-600" />Fast &amp; Secure Packaging</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-600" />Quality Tested</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Carousel opts={{ align: "start" }} className="mt-16 w-full">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            You May Also <span className="text-green-600">Like</span>
          </h2>
          <div className="flex gap-2">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </div>

        <CarouselContent className="-ml-4">
          {relatedProducts
            .filter((item) => item.id !== product.id)
            .map((item) => (
              <CarouselItem
                key={item.id}
                className="basis-[78%] pl-4 sm:basis-1/2 md:basis-1/3 xl:basis-1/5"
              >
                <div className="group relative h-full rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
                  <div className="absolute right-4 top-4 z-10 flex flex-col gap-1.5">
                    <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs text-gray-500 shadow-sm hover:text-red-500">
                      <FaRegHeart />
                    </button>
                    <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs text-gray-500 shadow-sm hover:text-green-600">
                      <FaExchangeAlt />
                    </button>
                    <Link href={`/products/${item.id}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs text-gray-500 shadow-sm hover:text-green-600">
                      <FaEye />
                    </Link>
                  </div>

                  <Link href={`/products/${item.id}`}>
                    <img src={item.imageCover} alt={item.title} className="mb-4 h-[220px] w-full object-contain sm:h-[260px]" />
                    <p className="mb-2 text-sm text-gray-500">{item.category?.name}</p>
                    <h3 className="mb-1 truncate text-base font-semibold text-gray-800 md:text-lg">{item.title}</h3>
                  </Link>

                  <div className="mb-3 flex items-center gap-1">
                    <div className="flex text-sm text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        star <= Math.round(item.ratingsAverage || 0)
                          ? <FaStar key={star} />
                          : <FaRegStar key={star} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {item.ratingsAverage} ({item.ratingsQuantity})
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      {item.priceAfterDiscount || item.price} EGP
                    </span>
                    <button type="button" className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700">
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                </div>
              </CarouselItem>
            ))}
        </CarouselContent>
      </Carousel>

      <section className="relative left-1/2 mt-16 grid w-screen -translate-x-1/2 grid-cols-1 gap-6 bg-green-50 px-[5%] py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-8">
        <div className="flex items-center gap-4">
          <FaTruck className="text-2xl text-green-600" />
          <div><p className="font-semibold text-gray-900">Free Shipping</p><p className="text-sm text-gray-500">On orders over 500 EGP</p></div>
        </div>
        <div className="flex items-center gap-4">
          <FaUndo className="text-2xl text-green-600" />
          <div><p className="font-semibold text-gray-900">Easy Returns</p><p className="text-sm text-gray-500">14-day return policy</p></div>
        </div>
        <div className="flex items-center gap-4">
          <FaShieldAlt className="text-2xl text-green-600" />
          <div><p className="font-semibold text-gray-900">Secure Payment</p><p className="text-sm text-gray-500">100% secure checkout</p></div>
        </div>
        <div className="flex items-center gap-4">
          <FaBoxOpen className="text-2xl text-green-600" />
          <div><p className="font-semibold text-gray-900">24/7 Support</p><p className="text-sm text-gray-500">Contact us anytime</p></div>
        </div>
      </section>
    </main>
  );
}