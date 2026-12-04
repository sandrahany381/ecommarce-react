import Link from "next/link";
import FeaturedProducts from "@/app/_components/FeaturedProducts/FeaturedProducts";


export default async function BrandPage({ params }: {params: Promise<{ id: string }>;}) {
  const { id } = await params;
  let brand: { name: string; image: string } | undefined;

  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`
    );
    const result = await response.json();
    brand = result.data;
  } catch {
    brand = undefined;
  }

  if (!brand) {
    return <main className="p-8 text-center">Brand not found.</main>;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-green-600 to-emerald-400 px-5 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm text-green-50">
            <Link href="/">Home</Link> / <Link href="/brands">Brands</Link> / {brand.name}
          </p>
          <div className="flex items-center gap-4">
            <img
              src={brand.image}
              alt={brand.name}
              className="h-16 w-16 rounded-xl bg-white object-contain p-2"
            />
            <div>
              <h1 className="text-3xl font-bold">{brand.name}</h1>
              <p className="text-sm text-green-50">Shop {brand.name} products</p>
            </div>
          </div>
        </div>
      </header>

      <FeaturedProducts brandId={id} brandName={brand.name} />
    </main>
  );
}