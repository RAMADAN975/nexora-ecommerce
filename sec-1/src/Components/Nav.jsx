import { Link } from "react-router-dom";
import {
  FiHome,
  FiShoppingBag,
  FiGrid,
  FiInfo,
  FiMail,
  FiHeart,
  FiShoppingCart,
  FiSearch,
  FiSun,
  FiMoon,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Nav = () => {
  return (
    <nav className="sticky  top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#111827]">
      <div className="mx-auto container  flex h-19 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white"
        >
          <FiShoppingBag className="text-purple-600" size={29} />
          Nexora<span className="text-purple-600">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <Link
            to="/"
            className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiHome size={21} />
            {/* <span className="text-xs font-medium">Home</span> */}
          </Link>

          <Link
            to="/products"
            className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiShoppingBag size={21} />
            {/* <span className="text-xs font-medium">Products</span> */}
          </Link>

          <Link
            to="/categories"
            className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiGrid size={21} />
            {/* <span className="text-xs font-medium">Categories</span> */}
          </Link>

          <Link
            to="/about"
            className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiInfo size={21} />
            {/* <span className="text-xs font-medium">About</span> */}
          </Link>

          <Link
            to="/contact"
            className="flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiMail size={21} />
            {/* <span className="text-xs font-medium">Contact</span> */}
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Search */}
          <div className="relative flex items-center">
            <input type="checkbox" id="search-toggle" className="peer hidden" />

            <label
              htmlFor="search-toggle"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-gray-700 transition hover:bg-purple-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <FiSearch size={21} />
            </label>

            <input
              type="text"
              placeholder="Search products..."
              className="absolute right-11 top-1/2 w-0 -translate-y-1/2 rounded-xl border border-gray-200 bg-white px-0 py-2 text-sm opacity-0 outline-none transition-all duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 peer-checked:w-40 peer-checked:px-3 peer-checked:opacity-100 sm:peer-checked:w-52 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>

          {/* Theme Button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition hover:bg-purple-50 hover:text-purple-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <FiSun size={21} className="dark:hidden" />
            <FiMoon size={21} className="hidden dark:block" />
          </button>

          {/* Profile */}
          <Link
            to="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-700 transition hover:bg-purple-200 dark:bg-gray-800 dark:text-purple-400"
          >
            <FiUser size={21} />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex flex-col items-center gap-1 text-gray-700 transition hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
          >
            <FiShoppingCart size={21} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-purple-600 text-[10px] text-white">
              0
            </span>
            {/* <span className="text-xs font-medium">Cart</span> */}
          </Link>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <input type="checkbox" id="mobile-menu" className="peer hidden" />

            <label
              htmlFor="mobile-menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
            >
              <FiMenu size={24} className="peer-checked:hidden" />
              <FiX size={24} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="hidden border-t border-gray-200 bg-white px-5 py-4 lg:hidden dark:border-gray-800 dark:bg-[#111827]">
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiHome size={19} /> Home
          </Link>

          <Link
            to="/products"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiShoppingBag size={19} /> Products
          </Link>

          <Link
            to="/categories"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiGrid size={19} /> Categories
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiInfo size={19} /> About
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiMail size={19} /> Contact
          </Link>

          <Link
            to="/wishlist"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiHeart size={19} /> Wishlist
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-3 text-gray-700 hover:text-purple-600 dark:text-gray-300"
          >
            <FiShoppingCart size={19} /> Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
