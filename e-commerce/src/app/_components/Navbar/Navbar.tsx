
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaBars, FaChevronDown, FaEnvelope, FaGift, FaHeadset,
  FaHeart, FaPhone, FaSearch, FaShoppingCart, FaTimes,
  FaTruck, FaUser, FaUserPlus,
} from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";


type Category = {
  _id: string;
  name: string;
};

function handleLogOut() {
  signOut({ redirect: true, callbackUrl: '/login' })

}





const navLinks = {
  Home: "/",
  Shop: "/shop",
  Categories: "/categories",
  Brands: "/brands",
};



function Logo() {
  return (
    <Link href="/" aria-label="FreshCart home" className="flex shrink-0 items-center gap-1.5 text-[25px] font-bold tracking-[-1px] text-[#263746] sm:text-[27px] xl:gap-2 xl:text-[34px]">
      <svg className="h-8 w-8 text-green-600 xl:h-9 xl:w-9" viewBox="0 0 42 38" aria-hidden="true" fill="none">
        <path d="M4 7h5l4.2 19.2a3 3 0 0 0 2.9 2.3h17.2M11 12h25l-4.1 13H14" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m34 8 3-5h4M17 17h16M18 21h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="17" cy="33" r="2.7" stroke="currentColor" strokeWidth="2" />
        <circle cx="31" cy="33" r="2.7" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span>FreshCart</span>
    </Link>
  );
}

export default function Navbar() {
  const { status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
        const result = await response.json();
        setCategories(result.data || []);
      } catch {
        setCategories([]);
      }
    }

    getCategories();
  }, []);
  const closeMenu = () => setMenuOpen(false);

 return (
  <header className="w-full border-b border-slate-200 bg-white text-slate-700">
    <div className="hidden border-b border-slate-200 xl:block">
      <div className="mx-auto flex min-h-[50px] max-w-[1440px] items-center justify-between gap-6 px-5 xl:px-8">
        <div className="flex items-center gap-8 text-[15px]">
          <span className="flex items-center gap-2">
            <FaTruck className="text-green-600" />
            Free Shipping on Orders 500 EGP
          </span>
          <span className="flex items-center gap-2">
            <FaGift className="text-green-600" />
            New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-5 text-[15px]">
          <a className="flex items-center gap-2 hover:text-green-700" href="tel:+18001234567">
            <FaPhone /> +1 (800) 123-4567
          </a>

          <a className="flex items-center gap-2 hover:text-green-700" href="mailto:support@freshcart.com">
            <FaEnvelope /> support@freshcart.com
          </a>

          <span className="h-6 border-l border-slate-200" />

          {status === "unauthenticated" && (
            <Link className="flex items-center gap-2 hover:text-green-700" href="/login">
              <FaUser /> Sign In
            </Link>
          )}

          {status === "unauthenticated" && (
            <Link className="flex items-center gap-2 hover:text-green-700" href="/register">
              <FaUserPlus /> Sign Up
            </Link>
          )}

          {status === "authenticated" && (
            <Button onClick={handleLogOut} className="rounded-md bg-red-500">
              Log Out
            </Button>
          )}
        </div>
      </div>
    </div>

    <div className="mx-auto flex min-h-[80px] max-w-[1440px] items-center justify-between gap-3 border-b-2 border-green-500 px-4 sm:px-5 md:min-h-[84px] md:border-0 xl:gap-4 xl:px-8">
      <Logo />

      <form role="search" className="mx-4 hidden h-[58px] min-w-[180px] max-w-[720px] flex-1 items-center rounded-full border border-slate-200 pl-6 pr-1 xl:flex">
        <input
          className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-slate-400"
          type="search"
          placeholder="Search for products, brands and more..."
          aria-label="Search products"
        />
        <button
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-600 text-lg text-white transition hover:bg-green-700"
          type="submit"
          aria-label="Search"
        >
          <FaSearch />
        </button>
      </form>

      <nav
        className="hidden shrink-0 items-center gap-4 text-[15px] md:flex lg:gap-6 lg:text-base xl:gap-7 xl:text-[18px]"
        aria-label="Main navigation"
      >
        <Link className="hover:text-green-700" href="/">Home</Link>
        <Link className="hover:text-green-700" href="/shop">Shop</Link>

        <div className="relative">
          <button
            className="flex items-center gap-2 hover:text-green-700"
            type="button"
            aria-expanded={categoriesOpen}
            onClick={() => setCategoriesOpen(!categoriesOpen)}
          >
            Categories <FaChevronDown className="text-xs" />
          </button>

          {categoriesOpen && (
            <div className="absolute left-0 top-full z-20 mt-3 min-w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-lg">
              <Link
                href="/categories"
                className="block rounded-lg px-3 py-2 text-sm hover:bg-green-50 hover:text-green-700"
                onClick={() => setCategoriesOpen(false)}
              >
                All Categories
              </Link>

              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/categories/${category._id}`}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-green-50 hover:text-green-700"
                  onClick={() => setCategoriesOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link className="hover:text-green-700" href="/brands">Brands</Link>
      </nav>

      <div className="ml-auto flex shrink-0 items-center gap-3 md:ml-0 md:gap-5">
        <a
          href="/support"
          className="hidden items-center gap-3 md:flex md:pr-0 xl:border-r xl:border-slate-200 xl:pr-5"
          aria-label="Support, 24/7 help"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-green-50 text-lg text-green-600 xl:h-12 xl:w-12 xl:text-xl">
            <FaHeadset />
          </span>
          <span className="hidden text-sm leading-5 text-slate-500 xl:inline">
            Support
            <br />
            <strong className="font-semibold text-slate-700">24/7 Help</strong>
          </span>
        </a>

        <Link className="hidden text-[25px] text-slate-500 hover:text-green-700 sm:inline-flex" href="/wishlist" aria-label="Wishlist">
          <FaHeart />
        </Link>

        <Link className="relative text-[24px] text-slate-500 hover:text-green-700 xl:text-[26px]" href="/cart" aria-label="Shopping cart">
          <FaShoppingCart />
        </Link>

        {status === "unauthenticated" && (
          <Link
            className="hidden h-[50px] items-center gap-2 rounded-full bg-green-600 px-7 font-semibold text-white shadow-sm transition hover:bg-green-700 xl:inline-flex"
            href="/login"
          >
            <FaUser /> Sign In
          </Link>
        )}

        <button
          className="grid h-[50px] w-[50px] place-items-center rounded-full bg-green-600 text-[22px] text-white md:hidden"
          type="button"
          aria-label="Open or close menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen && <FaTimes />}
          {!menuOpen && <FaBars />}
        </button>
      </div>
    </div>

    {menuOpen && (
      <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation menu">
        <button
          className="absolute inset-0 bg-black/50"
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
        />

        <aside className="relative ml-auto flex h-full w-[min(400px,92vw)] flex-col bg-white shadow-2xl">
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
            <Logo />
            <button
              className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-xl text-slate-600"
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <FaTimes />
            </button>
          </div>

          <div className="shrink-0 border-b border-slate-100 p-5">
            <form role="search" className="flex h-[58px] items-center rounded-2xl border border-slate-200 bg-slate-50 pl-5 pr-2">
              <input
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
              />
              <button
                className="grid h-10 w-10 place-items-center rounded-xl bg-green-600 text-white"
                type="submit"
                aria-label="Search"
              >
                <FaSearch />
              </button>
            </form>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              <Link className="rounded-xl px-4 py-4 text-[17px] hover:bg-green-50 hover:text-green-700" href="/" onClick={closeMenu}>
                Home
              </Link>

              <Link className="rounded-xl px-4 py-4 text-[17px] hover:bg-green-50 hover:text-green-700" href="/shop" onClick={closeMenu}>
                Shop
              </Link>

              <button
                className="flex w-full items-center justify-between rounded-xl px-4 py-4 text-left text-[17px] hover:bg-green-50 hover:text-green-700"
                type="button"
                aria-expanded={categoriesOpen}
                onClick={() => setCategoriesOpen(!categoriesOpen)}
              >
                Categories <FaChevronDown className="text-xs" />
              </button>

              {categoriesOpen && (
                <div className="grid gap-1 pb-2 pl-4">
                  <Link
                    href="/categories"
                    className="rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-green-50 hover:text-green-700"
                    onClick={() => {
                      setMenuOpen(false);
                      setCategoriesOpen(false);
                    }}
                  >
                    All Categories
                  </Link>

                  {categories.map((category) => (
                    <Link
                      key={category._id}
                      href={`/categories/${category._id}`}
                      className="rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-green-50 hover:text-green-700"
                      onClick={() => {
                        setMenuOpen(false);
                        setCategoriesOpen(false);
                      }}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}

              <Link className="rounded-xl px-4 py-4 text-[17px] hover:bg-green-50 hover:text-green-700" href="/brands" onClick={closeMenu}>
                Brands
              </Link>
            </nav>

            <div className="my-5 border-t border-slate-100" />

            <div className="grid gap-1">
              <Link className="flex items-center gap-4 rounded-xl px-4 py-3 text-[17px] hover:bg-green-50" href="/wishlist" onClick={closeMenu}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-50 text-xl text-rose-500">
                  <FaHeart />
                </span>
                Wishlist
              </Link>

              <Link className="flex items-center gap-4 rounded-xl px-4 py-3 text-[17px] hover:bg-green-50" href="/cart" onClick={closeMenu}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-green-50 text-xl text-green-600">
                  <FaShoppingCart />
                </span>
                Cart
              </Link>
            </div>

            <div className="my-5 border-t border-slate-100" />

            <div className="grid grid-cols-2 gap-3">
              {status === "authenticated" && (
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    handleLogOut();
                  }}
                  className="col-span-2 rounded-2xl bg-red-500 px-4 py-4 text-center font-semibold text-white hover:bg-red-600"
                >
                  Log Out
                </button>
              )}

              {status === "unauthenticated" && (
                <Link
                  className="rounded-2xl bg-green-600 px-4 py-4 text-center font-semibold text-white hover:bg-green-700"
                  href="/login"
                  onClick={closeMenu}
                >
                  Sign In
                </Link>
              )}

              {status === "unauthenticated" && (
                <Link
                  className="rounded-2xl border-2 border-green-600 px-4 py-4 text-center font-semibold text-green-700 hover:bg-green-50"
                  href="/register"
                  onClick={closeMenu}
                >
                  Sign Up
                </Link>
              )}
            </div>

            <Link className="mt-5 flex items-center gap-4 rounded-2xl bg-slate-50 p-4 text-slate-700" href="/support" onClick={closeMenu}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-100 text-xl text-green-600">
                <FaHeadset />
              </span>
              <span className="text-sm leading-5">
                <strong className="block text-base">Need Help?</strong>
                <span className="text-green-700">Contact Support</span>
              </span>
            </Link>
          </div>
        </aside>
      </div>
    )}
  </header>
);
}
