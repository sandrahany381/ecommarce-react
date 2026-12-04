import { Button } from "@base-ui/react";
import Link from "next/link";
import { FaStar, FaRegStar, } from "react-icons/fa";
import { FiRefreshCw, FiEye } from "react-icons/fi";
import AddBtn from "../AddBtn/AddBtn";
import WishlistButton from "../WishListButton/WishListButton";

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}



export interface Product {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount: number;
  sold: number;
  imageCover: string;
  images: string[];
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  ratingsQuantity: number;
  createdAt: string;
  updatedAt: string;
}



export default async function FeaturedProducts({ brandId ='', brandName='' }: { brandId?: string; brandName?: string }) {


  async function getAllProducts(): Promise<Product[] | undefined> {
    try {
     let url = "https://ecommerce.routemisr.com/api/v1/products";

if (brandId) {
  url += `?brand=${brandId}`;
}

const response = await fetch(url);

      const data = await response.json();
      return data.data;
    } catch {
      return undefined;
    }
  }

  const allProducts = await getAllProducts();

  return (
    <div className='w-[90%] mx-auto my-8'>
      {brandName ? (
        <div className="mb-6">
          <p className="mb-4 text-sm text-gray-600">
            Active Filters: <span className="text-purple-700">{brandName}</span>
          </p>
          <p className="text-sm text-gray-500">
            Showing {allProducts?.length} products
          </p>
        </div>
      ) : (
        <div className="mb-6 border-l-4 border-green-600 pl-3">
          <h1 className="text-2xl font-bold">
            Featured <span className="text-green-600">Products</span>
          </h1>
        </div>
      )}
     

      <div className='flex flex-wrap -mx-2'>
        {allProducts?.map((product) => {
          const discountPercent = product.priceAfterDiscount
            ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
            : null;

          return (
            <div key={product._id} className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-2'>
              <div className='border border-gray-200 rounded-lg p-3 hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between bg-white'>

                <div>
                  <div className='relative mb-3'>
                    <Link href={`/productdetails/${product._id}`}>
                      <img src={product.imageCover} alt={product.title} className='w-full h-52 object-contain cursor-pointer' />
                    </Link>

                    {discountPercent && (
                      <span className='absolute top-1 left-1 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded'>
                        -{discountPercent}%
                      </span>
                    )}

                    <div className='absolute top-1 right-1 flex flex-col gap-2 text-gray-600'>
                    
                      <WishlistButton productId={product._id} />
                      <Button className='w-7 h-7 rounded-full bg-white shadow-sm hover:text-green-500 flex items-center justify-center transition-colors cursor-pointer'>
                        <FiRefreshCw size={14} />
                      </Button>
                      <Link href={`/productdetails/${product._id}`} className='w-7 h-7 rounded-full bg-white shadow-sm hover:text-green-600 flex items-center justify-center transition-colors cursor-pointer'>
                        <FiEye size={14} />
                      </Link>
                    </div>
                  </div>

                  <span className='text-xs text-gray-500 block'>{product.category?.name}</span>
                  <Link href={`/productdetails/${product._id}`}>
                    <h2 className='text-base font-semibold text-gray-800 hover:text-green-600 transition-colors line-clamp-2 mt-0.5 cursor-pointer'>
                      {product.title}
                    </h2>
                  </Link>

                  <div className='rate flex items-center gap-1 mt-1.5 text-xs text-gray-500'>
                    <div className='flex text-yellow-400'>
                      {[1, 2, 3, 4, 5].map((star) =>
                        star <= Math.round(product.ratingsAverage) ? (
                          <FaStar key={star} />
                        ) : (
                          <FaRegStar key={star} />
                        )
                      )}
                    </div>
                    <span className='ml-1'>
                      {product.ratingsAverage} ({product.ratingsQuantity})
                    </span>
                  </div>
                </div>

                <div className='price flex justify-between items-center mt-4'>
                  {product.priceAfterDiscount ? (
                    <div className='flex gap-2 items-center'>
                      <span className='text-green-600 font-bold'>{product.priceAfterDiscount} EGP</span>
                      <span className='text-gray-400 text-sm line-through'>{product.price} EGP</span>
                    </div>
                  ) : (
                    <span className='font-bold text-gray-800'>{product.price} EGP</span>
                  )}

                  <AddBtn id={product.id} classes='w-9 h-9 rounded-full bg-green-600 hover:bg-green-700 text-white text-xl flex items-center justify-center cursor-pointer transition-colors' word='+' />
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
