import { motion } from "framer-motion";

function Partners() {
  const partners = [
    "/images/emirates-airlines-logo (1).png",
    "/images/qatar-airways-black-logo (1).png",
    "/images/lancaster (1).png",
    "/images/labadi-beach (1).png",
    "/images/marriott-hotels-resorts-logo (1).png",
    "/images/movenpick-hotels-logo (1).png",
    "/images/kempinski-hotel (1).png",
  ];

  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">
          <p
            data-aos="fade-up"
            className="text-blue-600 font-semibold uppercase tracking-[4px] mb-3"
          >
            Trusted Partners
          </p>

          <h2
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-bold text-gray-900"
          >
            Airlines & Hotels
            <span className="block text-blue-600">We Work With</span>
          </h2>

          <p
            data-aos="fade-up"
            className="mt-5 text-gray-600 max-w-2xl mx-auto"
          >
            We collaborate with globally recognized airlines, hotels, and tourism partners.
          </p>
        </div>

        {/* MARQUEE */}
        <div className="relative py-4 md:py-6">

          {/* fade edges */}
          <div className="absolute left-0 top-0 h-full w-16 md:w-24 bg-linear-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-16 md:w-24 bg-linear-to-l from-gray-50 to-transparent z-10" />

          <motion.div
            className="flex items-center gap-10 md:gap-14 lg:gap-20 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 22,
              repeat: Infinity,
            }}
          >
            {duplicatedPartners.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center shrink-0"
              >
                <img
                  src={logo}
                  alt="Partner Logo"
                  className="h-25 sm:h-25 md:h-25 lg:h-35 xl:h-40 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Partners;