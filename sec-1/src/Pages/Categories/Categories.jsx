import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight, FiShoppingBag } from "react-icons/fi";

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Discover modern technology and smart essentials.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
    count: "01",
  },
  {
    id: 2,
    name: "Jewelry",
    description: "Explore elegant details that make every moment special.",
    image: "https://images.unsplash.com/photo-1758995115785-d13726ac93f0?w=700",
    count: "02",
  },
  {
    id: 3,
    name: "Men's Clothing",
    description: "Timeless styles and everyday wardrobe essentials.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85",
    count: "03",
  },
  {
    id: 4,
    name: "Women's Clothing",
    description: "Discover beautiful pieces for every occasion.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    count: "04",
  },
];

const Categories = () => {
  return (
    <main className="bg-[#F6F3F8] text-[#171522] min-h-screen">
      {/* Hero Section */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-16">
        <div className="flex flex-col gap-6">
          <span className="text-[#7928CA] text-sm font-semibold tracking-[0.25em] uppercase">
            Discover Nexora
          </span>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-3xl">
              Explore Our
              <span className="block text-[#7928CA]">Categories.</span>
            </h1>

            <div className="max-w-md">
              <p className="text-[#777381] text-base md:text-lg leading-8">
                Find everything you need in one place. Explore our carefully
                selected collections and discover products that match your
                style.
              </p>

              <div className="flex items-center gap-3 mt-6">
                <span className="w-10 h-[2px] bg-[#7928CA]" />
                <span className="text-sm font-semibold tracking-wider">
                  04 COLLECTIONS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Collection */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pb-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[#7928CA] text-xs font-semibold tracking-[0.2em] uppercase">
              Browse Collections
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              Shop by Category
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/products"
              className="group relative w-full md:w-[calc(50%-12px)] h-[420px] md:h-[480px] overflow-hidden rounded-2xl"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#171522]/90 via-[#171522]/20 to-transparent" />

              <div className="absolute top-6 left-6 flex items-center justify-center w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm font-semibold">
                {category.count}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                <div className="flex items-end justify-between gap-4">
                  <div className="max-w-sm">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      {category.name}
                    </h3>

                    <p className="text-white/75 text-sm md:text-base leading-7">
                      {category.description}
                    </p>
                  </div>

                  <span className="shrink-0 w-12 h-12 rounded-full bg-white text-[#7928CA] flex items-center justify-center transition-all duration-300 group-hover:bg-[#7928CA] group-hover:text-white group-hover:rotate-45">
                    <FiArrowUpRight size={23} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-[1600px] mx-auto bg-[#171522] rounded-3xl px-8 py-14 md:px-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full bg-[#7928CA]/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[#B69AE5] text-xs font-semibold tracking-[0.25em] uppercase">
              Your Next Favorite Find
            </span>

            <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight mt-4">
              Find What You Love.
              <span className="block text-[#B69AE5]">Make It Yours.</span>
            </h2>

            <p className="text-white/60 mt-5 leading-7 max-w-lg">
              Explore our complete collection and discover something worth
              adding to your everyday life.
            </p>
          </div>

          <Link
            to="/products"
            className="relative z-10 shrink-0 flex items-center gap-3 bg-[#7928CA] hover:bg-[#6420AA] text-white px-8 py-4 rounded-full font-semibold transition-colors duration-300"
          >
            Explore Products
            <FiArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Categories;
