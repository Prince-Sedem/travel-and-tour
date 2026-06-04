import { useEffect } from "react";
import { FaPlaneDeparture, FaHotel, FaMapMarkedAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function Services() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 100,
    });
  }, []);

  const services = [
    {
      icon: <FaPlaneDeparture />,
      title: "Tour Packages",
      description:
        "Explore curated local and international tour experiences designed for unforgettable adventures.",
    },
    {
      icon: <FaHotel />,
      title: "Hotel Booking",
      description:
        "Book premium and affordable accommodations near top tourist destinations with ease.",
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "Tour Guide",
      description:
        "Professional local guides to help you discover hidden gems and rich cultural experiences.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-5 bg-gray-100 overflow-hidden"
    >
      {/* FLOATING PLANE */}
      <div className="absolute top-20 -left-32 text-blue-300 text-7xl animate-plane z-0">
        ✈
      </div>

      {/* SECOND PLANE */}
      <div className="absolute bottom-20 -right-32 text-blue-300 text-6xl animate-plane-reverse z-0">
        ✈
      </div>

      {/* BACKGROUND BLUR */}
      <div className="absolute top-0 right-0 w-100 h-100 bg-blue-200 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* SECTION HEADER */}
        <div data-aos="fade-up" className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-[4px] mb-3">
            Our Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Travel Services Designed
            <span className="block text-blue-600">For Every Explorer</span>
          </h2>
        </div>

        {/* SERVICES GRID */}
        <div
          
          data-aos-delay="200"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const bgColors = [
              "bg-red-100/80",
              "bg-yellow-200/80",
              "bg-green-100/80",
            ];

            const iconColors = [
              {
                base: "bg-red-200 text-red-600",
                hover: "group-hover:bg-red-600 group-hover:text-white",
              },
              {
                base: "bg-yellow-300 text-yellow-700",
                hover: "group-hover:bg-yellow-500 group-hover:text-white",
              },
              {
                base: "bg-green-200 text-green-600",
                hover: "group-hover:bg-green-600 group-hover:text-white",
              },
            ];

            const color = iconColors[index % iconColors.length];

            return (
              <div
                key={index}
                data-aos="fade-up"
                className={`relative group backdrop-blur-xl rounded-[30px] p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white ${bgColors[index % bgColors.length]}`}
              >
                {/* ICON */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all duration-300 ${color.base} ${color.hover}`}
                >
                  {service.icon}
                </div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-700 leading-relaxed">
                  {service.description}
                </p>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-400 rounded-[35px] transition-all duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
