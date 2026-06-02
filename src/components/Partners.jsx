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
          <p className="text-blue-600 font-semibold uppercase tracking-[4px] mb-3">
            Trusted Partners
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Airlines & Hotels
            <span className="block text-blue-600">We Work With</span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            We collaborate with globally recognized airlines, hotels, and
            tourism partners to provide seamless travel experiences for our
            clients.
          </p>
        </div>

        {/* LOGO MARQUEE */}
        <div className="relative overflow-hidden">
          {/* Fade Left */}
          <div className="absolute left-0 top-0 h-full w-24 bg-linear-to-r from-white to-transparent z-10"></div>

          {/* Fade Right */}
          <div className="absolute right-0 top-0 h-full w-24 bg-linear-to-l from-white to-transparent z-10"></div>

          <div className="flex w-max animate-marquee gap-8">
            {duplicatedPartners.map((logo, index) => (
              <div key={index} className="">
                <img src={logo} alt="Partner Logo" className="h-30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Partners;
