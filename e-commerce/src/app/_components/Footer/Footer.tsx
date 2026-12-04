import Link from "next/link";
import {
  FaShoppingCart,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { name: "All Products", href: "/shop" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
      { name: "Electronics", href: "/categories/electronics" },
      { name: "Men's Fashion", href: "/categories/men's-fashion" },
      { name: "Women's Fashion", href: "/categories/women's-fashion" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "My Account", href: "/account" },
      { name: "Order History", href: "/orders" },
      { name: "Wishlist", href: "/wishlist" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Sign In", href: "/login" },
      { name: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Help Center", href: "/help" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "Returns & Refunds", href: "/returns" },
      { name: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const socialLinks = [
  { name: "Facebook", icon: <FaFacebookF />, href: "https://facebook.com" },
  { name: "Twitter", icon: <FaTwitter />, href: "https://twitter.com" },
  { name: "Instagram", icon: <FaInstagram />, href: "https://instagram.com" },
  { name: "YouTube", icon: <FaYoutube />, href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#101a2a] text-gray-400">
      <div className="grid grid-cols-1 gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-5 lg:gap-12">
        <div>
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-3xl font-bold text-gray-800"
          >
            <FaShoppingCart className="text-green-500" />
            FreshCart
          </Link>

          <p className="mb-6 leading-7">
            FreshCart is your one-stop destination for quality products. From
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-2">
              <FaPhone />
              +1 (800) 123-4567
            </p>

            <p className="flex items-center gap-2">
              <FaEnvelope />
              <a
                href="mailto:support@freshcart.com"
                className="hover:text-green-400"
              >
                support@freshcart.com
              </a>
            </p>

            <p className="flex items-center gap-2">
              <FaMapMarkerAlt />
              123 Commerce Street, New York, NY 10001
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#202c3d] text-xl hover:bg-green-500 hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {footerLinks.map((section) => (
          <div key={section.title}>
            <h3 className="mb-7 text-xl font-bold text-white">
              {section.title}
            </h3>

            <ul className="space-y-5">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-between gap-5 border-t border-[#253044] px-5 py-7 md:flex-row">
        <p>© 2026 FreshCart. All rights reserved.</p>

        <div className="flex flex-wrap justify-center gap-6">
          <span className="flex items-center gap-2">
            <FaCcVisa /> Visa
          </span>
          <span className="flex items-center gap-2">
            <FaCcMastercard /> Mastercard
          </span>
          <span className="flex items-center gap-2">
            <FaCcPaypal /> PayPal
          </span>
        </div>
      </div>
    </footer>
  );
}