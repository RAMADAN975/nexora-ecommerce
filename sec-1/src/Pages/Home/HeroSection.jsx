import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaLaptop,
  FaHeadphones,
  FaMobileAlt,
} from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="bg-white px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
        {/* Content */}
        <div className="w-full flex-1 text-center lg:text-left">
          <span className="mb-6 inline-block rounded-full bg-purple-50 px-5 py-2 text-sm font-semibold text-purple-600">
            Discover the Nexora Experience
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Everything You Need,
            <span className="block text-purple-600">All in One Place.</span>
          </h1>

          <p className="mx-auto mb-9 max-w-xl text-base leading-8 text-gray-500 lg:mx-0">
            Explore a world of quality products, discover your favorites, and
            enjoy a shopping experience designed around you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 rounded-xl bg-purple-600 px-7 py-4 font-semibold text-white transition hover:bg-purple-700"
            >
              Shop Now
              <FaArrowRight />
            </Link>

            <Link
              to="/categories"
              className="rounded-xl border border-gray-200 px-7 py-4 font-semibold text-gray-700 transition hover:border-purple-500 hover:text-purple-600"
            >
              Explore Categories
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 lg:justify-start">
            <div>
              <p className="text-2xl font-bold text-gray-900">Quality</p>
              <p className="mt-1 text-sm text-gray-500">Products</p>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div>
              <p className="text-2xl font-bold text-gray-900">Easy</p>
              <p className="mt-1 text-sm text-gray-500">Shopping</p>
            </div>

            <div className="h-12 w-px bg-gray-200" />

            <div>
              <p className="text-2xl font-bold text-gray-900">Nexora</p>
              <p className="mt-1 text-sm text-gray-500">Experience</p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative flex min-h-[420px] w-full flex-1 items-center justify-center overflow-hidden rounded-[2rem] bg-purple-50 p-8">
          <div className="absolute h-72 w-72 rounded-full bg-purple-200/50 blur-3xl" />

          <div className="relative flex h-80 w-full max-w-md items-center justify-center">
            <div className="absolute left-2 top-8 flex h-36 w-36 -rotate-12 flex-col items-center justify-center rounded-3xl border border-white bg-white shadow-xl sm:left-8">
              <FaHeadphones className="text-5xl text-purple-600" />
              <span className="mt-3 text-sm font-semibold text-gray-700">
                Accessories
              </span>
            </div>

            <div className="absolute right-2 top-5 flex h-40 w-40 rotate-12 flex-col items-center justify-center rounded-3xl border border-white bg-white shadow-xl sm:right-8">
              <FaLaptop className="text-6xl text-gray-800" />
              <span className="mt-3 text-sm font-semibold text-gray-700">
                Electronics
              </span>
            </div>

            <div className="absolute bottom-0 z-10 flex h-44 w-44 flex-col items-center justify-center rounded-3xl border border-white bg-white shadow-2xl">
              <FaMobileAlt className="text-7xl text-purple-600" />
              <span className="mt-3 text-sm font-semibold text-gray-700">
                Technology
              </span>
            </div>
          </div>

          <span className="absolute bottom-6 right-6 rounded-full bg-white px-4 py-2 text-xs font-semibold text-purple-600 shadow-sm">
            Welcome to Nexora
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
