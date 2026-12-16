import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";

const ProductCard = ({
  product: { image, category, title, rating, price },
}) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#171522]/5 hover:border-[#B69AE5]/60 transition-all duration-300">
      {/* Product Image */}
      <div className="relative h-[280px] bg-[#F6F3F8] overflow-hidden flex items-center justify-center p-8">
        <span className="absolute top-4 left-4 bg-[#7928CA] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
          New
        </span>

        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#777381] hover:text-[#7928CA] transition-colors">
          <FiHeart size={19} />
        </button>

        <img
          src={image}
          alt="Product"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <span className="text-xs text-[#7928CA] font-semibold uppercase tracking-wider">
          {category}
        </span>

        <h3 className="text-[#171522] font-semibold text-base mt-2 line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center gap-1 mt-3 text-[#D6B77A]">
          <FiStar size={15} fill="currentColor" />
          <span className="text-sm font-semibold text-[#171522]">
            {rating.rate}
          </span>
        </div>

        <div className="flex items-center justify-between mt-5 gap-3">
          <span className="text-xl font-bold text-[#171522]">${price}</span>

          <button className="flex items-center justify-center gap-2 bg-[#171522] hover:bg-[#7928CA] text-white px-4 py-3 rounded-xl text-sm font-semibold transition-colors duration-300">
            <FiShoppingBag size={17} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
