import { FiMail, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";

const Contact = () => {
  return (
    <main className="bg-[#F6F3F8] min-h-screen">
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-20">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#7928CA] text-sm font-semibold tracking-[0.2em] uppercase">
            Get In Touch
          </span>

          <h1 className="text-4xl md:text-6xl font-semibold text-[#171522] mt-6 tracking-tight">
            We'd Love to
            <span className="block text-[#7928CA]">Hear From You.</span>
          </h1>

          <p className="text-[#777381] text-base md:text-lg leading-8 mt-6">
            Have a question or need assistance? Send us a message and our team
            will be happy to help you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="flex flex-col lg:flex-row bg-white rounded-[2rem] overflow-hidden border border-[#EAE5EF] shadow-sm">
          {/* Contact Information */}
          <div className="w-full lg:w-[40%] bg-[#171522] text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[#B69AE5] text-xs font-semibold tracking-[0.2em] uppercase">
                Contact Information
              </span>

              <h2 className="text-3xl font-semibold mt-5">Let's Talk.</h2>

              <p className="text-[#A6A2B0] leading-7 mt-4">
                We're here to answer your questions and make your shopping
                experience better.
              </p>

              <div className="flex flex-col gap-9 mt-14">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-[#B69AE5]">
                    <FiMail size={21} />
                  </div>

                  <div>
                    <h3 className="font-medium">Email Us</h3>
                    <p className="text-sm text-[#A6A2B0] mt-2">
                      support@nexora.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-[#B69AE5]">
                    <FiPhone size={21} />
                  </div>

                  <div>
                    <h3 className="font-medium">Call Us</h3>
                    <p className="text-sm text-[#A6A2B0] mt-2">
                      +1 (800) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-[#B69AE5]">
                    <FiMapPin size={21} />
                  </div>

                  <div>
                    <h3 className="font-medium">Our Location</h3>
                    <p className="text-sm text-[#A6A2B0] mt-2">
                      Worldwide Shipping
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#777381] mt-16">
              We're always happy to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-[60%] p-8 md:p-12">
            <div className="mb-9">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#171522]">
                Send Us a Message
              </h2>

              <p className="text-[#777381] text-sm mt-3">
                Fill out the form below and we'll get back to you.
              </p>
            </div>

            <form className="flex flex-col gap-6">
              {/* Name & Email */}
              <div className="flex flex-col md:flex-row gap-5">
                <div className="w-full">
                  <label className="block text-sm font-medium text-[#171522] mb-3">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-[#F6F3F8] border border-[#EAE5EF] rounded-xl px-4 py-4 text-sm outline-none focus:border-[#7928CA] transition-colors"
                  />
                </div>

                <div className="w-full">
                  <label className="block text-sm font-medium text-[#171522] mb-3">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-[#F6F3F8] border border-[#EAE5EF] rounded-xl px-4 py-4 text-sm outline-none focus:border-[#7928CA] transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-[#171522] mb-3">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="How can we help you?"
                  className="w-full bg-[#F6F3F8] border border-[#EAE5EF] rounded-xl px-4 py-4 text-sm outline-none focus:border-[#7928CA] transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-[#171522] mb-3">
                  Your Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message here..."
                  className="w-full resize-none bg-[#F6F3F8] border border-[#EAE5EF] rounded-xl px-4 py-4 text-sm outline-none focus:border-[#7928CA] transition-colors"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full md:w-fit inline-flex items-center justify-center gap-3 bg-[#7928CA] hover:bg-[#6820B2] text-white px-8 py-4 rounded-xl font-medium transition-all duration-300"
              >
                Send Message
                <FiArrowRight size={19} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
