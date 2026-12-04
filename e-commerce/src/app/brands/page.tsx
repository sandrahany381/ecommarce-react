import Link from "next/link";

type Brand = {
  _id: string;
  name: string;
  image: string;
};

export default async function BrandsPage() {
  let brands: Brand[] = [];

  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
    const result = await response.json();
    brands = result.data || [];
  } catch {
    brands = [];
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-violet-600 to-purple-400 px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm text-purple-100">
            <Link href="/">Home</Link> / Brands
          </p>
          <h1 className="text-3xl font-bold">Top Brands</h1>
          <p className="mt-1 text-sm text-purple-100">
            Shop from your favorite brands
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-8 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-24 items-center justify-center rounded-lg bg-slate-50 p-3">
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h2 className="mt-3 text-sm font-semibold text-slate-800">
              {brand.name}
            </h2>
          </Link>
        ))}
      </section>
    </main>
  );
}