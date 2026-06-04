import { FaGlobeAfrica, FaStar, FaUsers } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaGlobeAfrica />,
      title: "Top Destinations",
      description:
        "Explore carefully selected tourist destinations and hidden gems across the world.",
    },
    {
      icon: <FaStar />,
      title: "Best Experience",
      description:
        "We create unforgettable travel moments tailored for every traveler.",
    },
    {
      icon: <FaUsers />,
      title: "Expert Guides",
      description:
        "Professional tour guides with deep local knowledge and experience.",
    },
  ];

  const images = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600",
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=600",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600",
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=600",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600",
  ];

  return (
    <section className="relative py-24 bg-gray-100 overflow-hidden">
      {/* BACKGROUND BLURS */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div data-aos="fade-up" className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-[4px] mb-3">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Your Trusted Partner
            <span className="block text-blue-600">
              For Memorable Adventures
            </span>
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            We combine premium travel experiences, trusted expertise, and
            world-class customer care to make every journey unforgettable.
          </p>
        </div>

        {/* MAIN LAYOUT (SWAPPED) */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT (FEATURES) */}
          <div className="space-y-10">
            {features.map((feature, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="flex gap-5 items-start"
              >
                {/* ICON */}
                <div className="text-blue-600 text-2xl mt-1">
                  {feature.icon}
                </div>

                {/* TEXT */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT FLOATING CIRCLES */}
          <div
            data-aos="zoom-in"
            className="relative h-130 flex items-center justify-center"
          >
            {/* BIG CENTER IMAGE */}
            <img
              src={images[0]}
              className="w-60 h-60 rounded-full object-cover shadow-2xl absolute"
              style={{ top: "10%", left: "20%" }}
            />

            {/* SMALL FLOATING IMAGES */}
            <img
              src={images[2]}
              className="w-36 h-36 rounded-full object-cover shadow-xl absolute animate-bounce"
              style={{ bottom: "10%", left: "0%" }}
            />

            <img
              src={images[3]}
              className="w-44 h-44 rounded-full object-cover shadow-xl absolute"
              style={{ bottom: "0%", right: "20%" }}
            />

            <img
              src={images[4]}
              className="w-32 h-32 rounded-full object-cover shadow-xl absolute animate-bounce"
              style={{ top: "20%", right: "0%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
