import Link from "next/link";
import type { Category } from "../FeaturedProducts/FeaturedProducts";

export default async function HomeCategory() {
  async function getAllCategories(): Promise<Category[] | undefined> {

    
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/categories"
      );
      const data = await response.json();
      return data.data;
    } catch {
      return undefined;
    }
  }

  const allCategories = await getAllCategories();

  return (
    <div className="mx-auto w-[90%]">
      <div className="mb-6 border-l-4 border-green-600 pl-3">
        <h1 className="text-2xl font-bold">
          Shop By <span className="text-green-600">Category</span>
        </h1>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {allCategories?.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="flex w-full flex-col items-center justify-center gap-3 rounded-lg border p-5 shadow transition-all hover:shadow-xl sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6"
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-16 w-16 rounded-full object-cover"
            />
            <h2 className="font-semibold text-gray-900">{category.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}