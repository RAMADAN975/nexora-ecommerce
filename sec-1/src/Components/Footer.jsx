import {
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-[#171522] text-[#F6F3F8]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 pt-16 pb-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Nexora<span className="text-[#B69AE5]">.</span>
            </h2>

            <p className="text-[#A6A2B0] text-sm leading-7 mt-5 max-w-xs">
              Discover a world of quality and style. Shop smarter, live better,
              and experience shopping beyond expectations.
            </p>

            <div className="flex items-center gap-3 mt-7">
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, index) => (
                <Link
                  key={index}
                  to="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-[#B9B5C3] hover:bg-[#7928CA] hover:text-white hover:border-[#7928CA] transition-all duration-300"
                >
                  <Icon size={17} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-[#A6A2B0]">
              <li>
                <Link to="/" className="hover:text-[#B69AE5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#B69AE5] transition-colors"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-[#B69AE5] transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#B69AE5] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#B69AE5] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm text-[#A6A2B0]">
              <li>
                <Link to="#" className="hover:text-[#B69AE5] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#B69AE5] transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#B69AE5] transition-colors">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#B69AE5] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#B69AE5] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Stay Connected
            </h3>

            <p className="text-sm text-[#A6A2B0] leading-7 mb-5">
              Subscribe to receive updates, exclusive offers, and the latest
              arrivals.
            </p>

            <div className="flex items-center border border-white/15 rounded-xl overflow-hidden bg-white/[0.04] focus-within:border-[#B69AE5] transition-colors">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full min-w-0 bg-transparent px-4 py-3 text-sm text-white placeholder:text-[#777381] outline-none"
              />

              <button className="shrink-0 bg-[#7928CA] hover:bg-[#8D45D8] px-4 py-3 text-white transition-colors">
                <FiArrowRight size={19} />
              </button>
            </div>

            <p className="text-xs text-[#777381] mt-3">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="border-y border-white/10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-3 text-sm text-[#A6A2B0]">
            <FiMail className="text-[#B69AE5]" size={18} />
            support@nexora.com
          </div>

          <div className="flex items-center gap-3 text-sm text-[#A6A2B0]">
            <FiPhone className="text-[#B69AE5]" size={18} />
            +1 (800) 123-4567
          </div>

          <div className="flex items-center gap-3 text-sm text-[#A6A2B0]">
            <FiMapPin className="text-[#B69AE5]" size={18} />
            Worldwide Shipping
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#777381]">
            © 2026 Nexora. All rights reserved.
          </p>

          <p className="text-xs text-[#777381] flex items-center gap-1">
            Designed for better shopping
            <span className="text-[#B69AE5]">✦</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
