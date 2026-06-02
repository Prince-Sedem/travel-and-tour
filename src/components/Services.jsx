import { FaPlaneDeparture, FaHotel, FaMapMarkedAlt } from "react-icons/fa";

function Services() {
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
    <section id="services" className="relative py-5 bg-gray-100 overflow-hidden">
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
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold uppercase tracking-[4px] mb-3">
            Our Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Travel Services Designed
            <span className="block text-blue-600">For Every Explorer</span>
          </h2>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-xl rounded-[30px] p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white"
            >
              {/* ICON */}
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* HOVER BORDER EFFECT */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-[35px] transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>

      {/* CUSTOM ANIMATIONS */}
      <style>{`
        @keyframes planeMove {
          0% {
            transform: translateX(0) translateY(0) rotate(10deg);
          }

          50% {
            transform: translateX(120vw) translateY(-40px) rotate(15deg);
          }

          100% {
            transform: translateX(240vw) translateY(0) rotate(10deg);
          }
        }

        @keyframes planeReverse {
          0% {
            transform: translateX(0) translateY(0) rotate(-10deg);
          }

          50% {
            transform: translateX(-120vw) translateY(40px) rotate(-15deg);
          }

          100% {
            transform: translateX(-240vw) translateY(0) rotate(-10deg);
          }
        }

        .animate-plane {
          animation: planeMove 18s linear infinite;
        }

        .animate-plane-reverse {
          animation: planeReverse 22s linear infinite;
        }
      `}</style>
    </section>
  );
}

export default Services;
