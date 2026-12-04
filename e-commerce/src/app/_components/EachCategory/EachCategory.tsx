import Link from "next/link";
import { FaRegHeart, FaRegStar, FaStar } from "react-icons/fa";
import { FiEye, FiRefreshCw } from "react-icons/fi";
import AddBtn from "../AddBtn/AddBtn";
import type { Category, Product } from "../FeaturedProducts/FeaturedProducts";

export default async function EachCategory({ category }: { category: string }) {
  async function getAllCategories(): Promise<Category[] | undefined> {
    try {
      const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
      const data = await response.json();
      return data.data;
    } catch {
      return undefined;
    }
  }

  async function getProducts(categoryId: string): Promise<Product[] | undefined> {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoryId}`
      );
      const data = await response.json();
      return data.data;
    } catch {
      return undefined;
    }
  }

  const allCategories = await getAllCategories();
const currentCategory = allCategories?.find(
  (item) => item._id === category
);
  const products = currentCategory
    ? await getProducts(currentCategory._id)
    : undefined;

  return (
    <main className="min-h-screen bg-slate-50 pb-10">
      <div className="bg-gradient-to-r from-green-600 to-emerald-400 px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm text-green-50">
            <Link href="/">Home</Link> / <Link href="/categories">Categories</Link> / {category}
          </p>

          <div className="flex items-center gap-4">
            <img
              src={currentCategory?.image}
              alt={currentCategory?.name}
              className="h-16 w-16 rounded-xl bg-white object-cover p-2"
            />
            <div>
              <h1 className="text-3xl font-bold">{currentCategory?.name}</h1>
              <p className="text-sm text-green-50">
                Browse products in {currentCategory?.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span>Active Filters:</span>
          <span className="rounded-full bg-green-100 px-4 py-2 text-green-800">
            {currentCategory?.name}
          </span>
          <Link href="/shop" className="underline">Clear all</Link>
        </div>

        <p className="mb-5 text-sm text-slate-500">
          Showing {products?.length ?? 0} products
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products?.map((product) => {
            const discount = product.priceAfterDiscount
              ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
              : 0;

            return (
              <div
                key={product._id}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:shadow-lg"
              >
                <div className="relative">
                  <Link href={`/productdetails/${product._id}`}>
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      className="h-48 w-full object-contain sm:h-56"
                    />
                  </Link>

                  {discount > 0 && (
                    <span className="absolute left-1 top-1 rounded bg-red-500 px-2 py-1 text-xs text-white">
                      -{discount}%
                    </span>
                  )}

                  <div className="absolute right-1 top-1 flex flex-col gap-2 text-slate-600">
                    <button type="button" className="grid h-8 w-8 place-items-center rounded-full bg-white shadow">
                      <FaRegHeart />
                    </button>
                    <button type="button" className="grid h-8 w-8 place-items-center rounded-full bg-white shadow">
                      <FiRefreshCw />
                    </button>
                    <Link
                      href={`/productdetails/${product._id}`}
                      className="grid h-8 w-8 place-items-center rounded-full bg-white shadow"
                    >
                      <FiEye />
                    </Link>
                  </div>
                </div>

                <p className="mt-2 text-xs text-slate-500">{product.category.name}</p>
                <Link
                  href={`/productdetails/${product._id}`}
                  className="mt-1 block min-h-10 text-sm font-semibold hover:text-green-700"
                >
                  {product.title}
                </Link>

                <div className="mt-2 flex items-center gap-1 text-xs text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) =>
                    star <= Math.round(product.ratingsAverage)
                      ? <FaStar key={star} />
                      : <FaRegStar key={star} />
                  )}
                  <span className="ml-1 text-slate-500">
                    {product.ratingsAverage} ({product.ratingsQuantity})
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xs">
                    {product.priceAfterDiscount ? (
                      <>
                        <b className="text-green-700">{product.priceAfterDiscount} EGP</b>
                        <span className="ml-1 text-slate-400 line-through">
                          {product.price}
                        </span>
                      </>
                    ) : (
                      <b>{product.price} EGP</b>
                    )}
                  </div>
                  <AddBtn
                    id={product.id}
                    classes="grid h-9 w-9 place-items-center rounded-full bg-green-700 text-xl text-white"
                    word="+"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}