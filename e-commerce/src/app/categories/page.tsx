import HomeCategory from "../_components/HomeCategory/HomeCategory";

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <p className="mb-4 text-sm text-slate-500">Home / Categories</p>

        <header className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-400 px-6 py-8 text-white">
          <h1 className="text-2xl font-bold">All Categories</h1>
          <p className="mt-1 text-sm text-green-50">
            Browse our wide range of product categories
          </p>
        </header>

        <div className="py-8">
          <HomeCategory />
        </div>
      </div>
    </main>
  );
}