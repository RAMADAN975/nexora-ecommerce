import {
  FiSearch,
  FiSliders,
  FiChevronDown,
  FiArrowRight,
} from "react-icons/fi";
import ProductCard from "./../../Components/ProductCard";
import { useProducts } from "../../Context/ProductsContext";

const Products = () => {
  const {
    setSearchInput,
    setCategoriesProducts,
    setSortProducts,
    filteredproducts,
    searchInput,
  } = useProducts();
  return (
    <main className="min-h-screen bg-[#F6F3F8] text-[#171522]">
      {/* Hero Section */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-14">
        <span className="text-[#7928CA] text-sm font-semibold tracking-[0.25em] uppercase">
          The Nexora Collection
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mt-5">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Discover
              <span className="text-[#7928CA]"> Products.</span>
            </h1>

            <p className="text-[#777381] mt-5 max-w-xl leading-8">
              Explore our collection of carefully selected products. Find
              quality, style, and everything you need in one place.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#777381]">
            <span className="w-2 h-2 rounded-full bg-[#7928CA]" />
            Discover something new
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 pb-24">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-[#171522]/10 pb-6">
          <div>
            <span className="text-xs text-[#7928CA] font-semibold uppercase tracking-[0.2em]">
              Our Collection
            </span>

            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              All Products
            </h2>
          </div>

          <span className="text-sm text-[#777381]">
            Explore our latest collection
          </span>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-8">
          {/* Search */}
          <div className="relative w-full lg:max-w-sm">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777381]"
              size={19}
            />

            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-white border border-[#171522]/10 rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none focus:border-[#7928CA] transition-colors placeholder:text-[#A29EAA]"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 bg-white border border-[#171522]/10 rounded-xl px-4 py-3 text-sm font-medium hover:border-[#7928CA] transition-colors">
              <FiSliders size={17} />
              Filters
            </button>
            {/* Sort By */}
            <div className="relative w-full sm:w-64">
              <FiSliders
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7928CA] pointer-events-none"
              />

              <select
                defaultValue="featured"
                className="w-full appearance-none bg-white border border-[#171522]/10 rounded-xl pl-11 pr-11 py-3.5 text-sm font-medium text-[#171522] outline-none cursor-pointer hover:border-[#7928CA] focus:border-[#7928CA] transition-colors"
                onChange={(e) => {
                  setSortProducts(e.target.value);
                }}
              >
                <option value="featured">Featured</option>
                <option value="top-rated">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>

              <FiChevronDown
                size={17}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777381] pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-3 overflow-x-auto pb-5 mb-5">
          <button
            onClick={() => setCategoriesProducts("all")}
            className={`shrink-0 px-5 cursor-pointer py-2.5 rounded-full text-sm font-semibold transition-colors ${"bg-white text-[#777381] hover:bg-[#7928CA]/10 hover:text-[#7928CA]"}`}
          >
            All
          </button>
          <button
            onClick={() => setCategoriesProducts("men's clothing")}
            className={`shrink-0 px-5 cursor-pointer py-2.5 rounded-full text-sm font-semibold transition-colors ${"bg-white text-[#777381] hover:bg-[#7928CA]/10 hover:text-[#7928CA]"}`}
          >
            Men's Clothing
          </button>
          <button
            onClick={() => setCategoriesProducts("jewelery")}
            className={`shrink-0 px-5 cursor-pointer py-2.5 rounded-full text-sm font-semibold transition-colors ${"bg-white text-[#777381] hover:bg-[#7928CA]/10 hover:text-[#7928CA]"}`}
          >
            Jewelery
          </button>
          <button
            onClick={() => setCategoriesProducts("electronics")}
            className={`shrink-0 px-5 cursor-pointer py-2.5 rounded-full text-sm font-semibold transition-colors ${"bg-white text-[#777381] hover:bg-[#7928CA]/10 hover:text-[#7928CA]"}`}
          >
            Electronics
          </button>
          <button
            onClick={() => setCategoriesProducts("women's clothing")}
            className={`shrink-0 px-5 cursor-pointer py-2.5 rounded-full text-sm font-semibold transition-colors ${"bg-white text-[#777381] hover:bg-[#7928CA]/10 hover:text-[#7928CA]"}`}
          >
            Women's Clothing
          </button>
        </div>

        {/* Products Display Area */}
        <div className="flex flex-wrap gap-6">
          {/* Temporary Product Card - Replace with your map() */}
          <div className="w-full flex flex-wrap gap-6">
            {filteredproducts.map((product) => (
              <div
                key={product.id}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] border-[0.25px] rounded-2xl"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          {/* Your 20 Products Will Be Displayed Here */}
        </div>

        {/* Pagination Area */}
        {/* <div className="flex items-center justify-center mt-16">
          <div className="flex items-center gap-3">
            <button className="w-11 h-11 rounded-xl bg-[#7928CA] text-white font-semibold">
              1
            </button>

            <button className="w-11 h-11 rounded-xl bg-white text-[#777381] hover:bg-[#7928CA]/10 transition-colors">
              2
            </button>

            <button className="w-11 h-11 rounded-xl bg-white text-[#777381] hover:bg-[#7928CA]/10 transition-colors">
              <FiArrowRight size={18} />
            </button>
          </div>
        </div> */}
      </section>
    </main>
  );
};

export default Products;
