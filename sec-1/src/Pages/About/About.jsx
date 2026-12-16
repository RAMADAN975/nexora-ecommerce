import {
  FiArrowUpRight,
  FiStar,
  FiShoppingBag,
  FiShield,
  FiHeadphones,
} from "react-icons/fi";

const About = () => {
  return (
    <main className="bg-[#F6F3F8] text-[#171522]">
      {/* Hero Section */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div>
            <span className="text-[#7928CA] text-sm font-semibold tracking-[0.2em] uppercase">
              About Nexora
            </span>

            <h1 className="text-4xl md:text-6xl xl:text-7xl font-semibold leading-[1.12] tracking-tight mt-6">
              Shopping Made
              <span className="block text-[#7928CA]">More Meaningful.</span>
            </h1>

            <p className="text-[#777381] text-base md:text-lg leading-8 max-w-lg mt-7">
              We bring quality, style, and convenience together to create a
              better everyday shopping experience. Discover products that make
              every moment better.
            </p>

            <a
              href="#our-story"
              className="inline-flex items-center gap-3 mt-9 bg-[#7928CA] text-white px-7 py-4 rounded-xl font-medium hover:bg-[#6820B2] transition-all duration-300"
            >
              Discover Our Story
              <FiArrowUpRight size={19} />
            </a>

            <div className="flex items-center gap-3 mt-12">
              <span className="w-10 h-[1px] bg-[#7928CA]" />
              <span className="text-xs tracking-[0.2em] text-[#777381] uppercase">
                Discover the Nexora difference
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-[#B69AE5]/30 rounded-full blur-3xl" />

            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
              alt="Nexora product collection"
              className="relative w-full h-[380px] md:h-[520px] object-cover rounded-[2rem]"
            />

            <div className="absolute bottom-6 left-6 right-6 bg-[#171522]/90 backdrop-blur-md rounded-2xl p-5 text-white">
              <p className="text-[#B69AE5] text-xs tracking-[0.2em] uppercase">
                The Nexora Experience
              </p>
              <p className="text-xl font-medium mt-2">
                Quality in every detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="text-[#7928CA] text-sm font-semibold tracking-[0.2em] uppercase">
            Our Story
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mt-5 leading-tight">
            A Better Way to Discover
            <span className="block text-[#7928CA]">What You Love.</span>
          </h2>

          <div className="w-16 h-1 bg-[#B69AE5] rounded-full mx-auto mt-8 mb-9" />

          <div className="max-w-3xl mx-auto space-y-6 text-[#777381] text-base md:text-lg leading-9">
            <p>
              At Nexora, we believe shopping should be simple, enjoyable, and
              accessible. Our goal is to bring together carefully selected
              products across different categories, making it easier to find
              what fits your lifestyle.
            </p>

            <p>
              From everyday essentials to the latest trends, we focus on
              creating a smooth shopping experience where quality, style, and
              convenience come together.
            </p>

            <p>
              We're here to make discovering your next favorite product easier
              than ever.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Nexora */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-24">
        <div className="text-center mb-14">
          <span className="text-[#7928CA] text-sm font-semibold tracking-[0.2em] uppercase">
            Why Nexora
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold mt-5 tracking-tight">
            Why Shop With Us?
          </h2>

          <p className="text-[#777381] mt-5 max-w-xl mx-auto leading-7">
            More than products, we care about the experience behind every
            purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="group bg-white p-8 rounded-2xl border border-[#EAE5EF] hover:border-[#B69AE5] hover:bg-[#F0EAF8] transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#F0EAF8] group-hover:bg-white flex items-center justify-center text-[#7928CA] transition-all">
              <FiStar size={26} />
            </div>

            <h3 className="text-xl font-semibold mt-7">Quality First</h3>

            <p className="text-[#777381] text-sm leading-7 mt-3">
              Products selected with care to bring you quality you can
              appreciate.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border border-[#EAE5EF] hover:border-[#B69AE5] hover:bg-[#F0EAF8] transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#F0EAF8] group-hover:bg-white flex items-center justify-center text-[#7928CA] transition-all">
              <FiShoppingBag size={26} />
            </div>

            <h3 className="text-xl font-semibold mt-7">Easy Shopping</h3>

            <p className="text-[#777381] text-sm leading-7 mt-3">
              A simple and smooth shopping experience from browsing to checkout.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border border-[#EAE5EF] hover:border-[#B69AE5] hover:bg-[#F0EAF8] transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#F0EAF8] group-hover:bg-white flex items-center justify-center text-[#7928CA] transition-all">
              <FiShield size={26} />
            </div>

            <h3 className="text-xl font-semibold mt-7">Secure Shopping</h3>

            <p className="text-[#777381] text-sm leading-7 mt-3">
              A shopping experience designed with your security and confidence
              in mind.
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border border-[#EAE5EF] hover:border-[#B69AE5] hover:bg-[#F0EAF8] transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#F0EAF8] group-hover:bg-white flex items-center justify-center text-[#7928CA] transition-all">
              <FiHeadphones size={26} />
            </div>

            <h3 className="text-xl font-semibold mt-7">Customer Care</h3>

            <p className="text-[#777381] text-sm leading-7 mt-3">
              We're always here to help make your shopping experience better.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
