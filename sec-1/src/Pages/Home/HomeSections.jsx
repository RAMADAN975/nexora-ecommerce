import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaUndo,
  FaStar,
  FaHeart,
  FaShoppingBag,
} from "react-icons/fa";

const HomeSections = () => {
  const products = [
    {
      name: "Wireless Headphones",
      category: "Electronics",
      price: "$89.99",
      oldPrice: "$119.99",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      label: "BEST SELLER",
    },
    {
      name: "Minimal Laptop",
      category: "Electronics",
      price: "$499.99",
      oldPrice: "$549.99",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
      label: "POPULAR",
    },
    {
      name: "Gold Necklace Set",
      category: "Jewelry",
      price: "$59.99",
      oldPrice: "$79.99",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1758995115785-d13726ac93f0?w=700",
      label: "NEW ARRIVAL",
    },
    {
      name: "Classic Wristwatch",
      category: "Accessories",
      price: "$129.99",
      oldPrice: "",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      label: "FEATURED",
    },
  ];

  const categories = [
    {
      name: "Electronics",
      subtitle: "Technology & Devices",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
      number: "01",
    },
    {
      name: "Jewelry",
      subtitle: "Timeless Details",
      image:
        "https://images.unsplash.com/photo-1758995115785-d13726ac93f0?w=700",
      number: "02",
    },
    {
      name: "Men's Clothing",
      subtitle: "Everyday Essentials",
      image:
        "https://www.grayers.com/cdn/shop/files/12.13_MOB_Slider_1024x1024.jpg?v=1703268934",
      number: "03",
    },
    {
      name: "Women's Clothing",
      subtitle: "Style & Elegance",
      image:
        "https://soyaconcept.se/cdn/shop/articles/download_fb8fc7d6-a7a2-4741-8792-67f07af2441e.png?v=1776761509",
      number: "04",
    },
  ];

  const benefits = [
    {
      icon: <FaShippingFast />,
      title: "Convenient Shopping",
      description: "A smooth and effortless way to discover your favorites.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality Selection",
      description: "Explore a carefully presented range of products.",
    },
    {
      icon: <FaHeadset />,
      title: "Customer Support",
      description: "We're here to make your shopping experience easier.",
    },
    {
      icon: <FaUndo />,
      title: "Easy Exploration",
      description: "Discover different categories all in one place.",
    },
  ];

  return (
    <>
      {/* Shop by Categories */}
      <section className="bg-[#F6F3F8] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#7928CA]">
                Curated Collections
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#171522] sm:text-5xl">
                Find Your <span className="font-normal italic">Style.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#777381]">
                Explore our collections and discover pieces that match your
                lifestyle.
              </p>
            </div>

            <Link
              to="/categories"
              className="group inline-flex items-center gap-3 border-b border-[#7928CA] pb-2 text-sm font-semibold text-[#171522] transition hover:text-[#7928CA]"
            >
              Explore All Categories
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.number}
                to="/products"
                className="group relative h-[340px] overflow-hidden rounded-2xl bg-[#E8E2EF]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171522]/85 via-[#171522]/10 to-transparent" />

                <span className="absolute right-5 top-5 text-sm font-semibold text-white/80">
                  {category.number}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#D6B77A]">
                    {category.subtitle}
                  </p>

                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{category.name}</h3>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition group-hover:border-[#D6B77A] group-hover:bg-[#D6B77A] group-hover:text-[#171522]">
                      <FaArrowRight className="-rotate-45" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#FBFAF8] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#7928CA]">
                The Selection
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#171522] sm:text-5xl">
                Featured <span className="font-normal italic">Pieces.</span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#777381]">
                A selection of products worth discovering.
              </p>
            </div>

            <Link
              to="/products"
              className="group inline-flex items-center gap-3 border-b border-[#7928CA] pb-2 text-sm font-semibold text-[#171522] transition hover:text-[#7928CA]"
            >
              View All Products
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div key={product.name} className="group">
                <div className="relative h-[310px] overflow-hidden rounded-2xl bg-[#F0EDF2]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 bg-[#171522] px-3 py-2 text-[10px] font-bold tracking-[0.15em] text-white">
                    {product.label}
                  </span>

                  <button
                    type="button"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171522] shadow-sm transition hover:bg-[#7928CA] hover:text-white"
                    aria-label="Add to wishlist"
                  >
                    <FaHeart />
                  </button>

                  <Link
                    to="/products"
                    className="absolute bottom-4 left-4 right-4 flex translate-y-3 items-center justify-center gap-3 bg-[#171522] py-3 text-xs font-bold uppercase tracking-widest text-white opacity-0 transition duration-300 hover:bg-[#7928CA] group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <FaShoppingBag />
                    Explore Product
                  </Link>
                </div>

                <div className="pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7928CA]">
                      {product.category}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-[#9A7B43]">
                      <FaStar />
                      {product.rating}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#171522] transition group-hover:text-[#7928CA]">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-lg font-bold text-[#171522]">
                      {product.price}
                    </span>

                    {product.oldPrice && (
                      <span className="text-sm text-[#A5A1AA] line-through">
                        {product.oldPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="bg-[#FBFAF8] px-6 pb-24 md:px-12 lg:px-20">
        <div className="relative mx-auto flex max-w-7xl flex-col overflow-hidden rounded-[2rem] bg-[#171522] md:min-h-[400px] md:flex-row">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#D6B77A]/20" />

          <div className="relative z-10 flex flex-1 flex-col justify-center px-8 py-16 md:px-16">
            <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#D6B77A]">
              <span className="h-px w-8 bg-[#D6B77A]" />
              The Nexora Collection
            </span>

            <h2 className="mt-7 max-w-xl text-3xl font-bold leading-tight text-white sm:text-5xl">
              A Better Way to
              <span className="block font-normal italic text-[#B69AE5]">
                Discover More.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
              Great finds, timeless details, and everyday essentials. Explore
              the collection and find something made for you.
            </p>

            <Link
              to="/products"
              className="mt-9 inline-flex w-fit items-center gap-4 bg-[#D6B77A] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#171522] transition hover:bg-white"
            >
              Explore Collection
              <FaArrowRight />
            </Link>
          </div>

          <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-gradient-to-br from-[#30263D] to-[#171522] md:min-h-full">
            <div className="absolute h-64 w-64 rounded-full border border-[#D6B77A]/20" />
            <div className="absolute h-48 w-48 rounded-full border border-[#D6B77A]/30" />

            <div className="relative flex h-40 w-40 rotate-6 items-center justify-center rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
              <span className="text-7xl font-black tracking-tighter text-[#D6B77A]">
                N.
              </span>
            </div>

            <span className="absolute bottom-10 right-10 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
              Beyond Shopping
            </span>
          </div>
        </div>
      </section>

      {/* Why Choose Nexora */}
      <section className="bg-[#F1EDF4] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#7928CA]">
              Why Nexora
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#171522] sm:text-5xl">
              More Than Just{" "}
              <span className="font-normal italic">Shopping.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#777381]">
              Every detail matters. Discover a shopping experience built around
              simplicity, quality, and convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#DED7E5] bg-[#DED7E5] sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group bg-[#F8F6F9] px-7 py-10 transition duration-300 hover:bg-[#7928CA]/10"
              >
                <span className="mb-8 block text-xs font-semibold tracking-widest text-[#A69BAF]">
                  0{index + 1}
                </span>

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDE5F5] text-2xl text-[#7928CA] transition group-hover:bg-[#7928CA] group-hover:text-white">
                  {benefit.icon}
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#171522] transition group-hover:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#777381] transition group-hover:text-white/55">
                  {benefit.description}
                </p>

                <div className="mt-8 h-px w-10 bg-[#D6B77A] transition-all group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeSections;
