import React from "react";
import { motion } from "framer-motion";

const FeaturedTours = () => {
  const tours = [
    {
      id: 1,
      title: "Kakum National Park",
      location: "Ghana",
      image: "/images/kakum-park.png",
    },
    {
      id: 2,
      title: "Cape Coast Castle",
      location: "Ghana",
      image: "/images/capecoast-castle.png",
    },
    {
      id: 3,
      title: "Wli Waterfalls",
      location: "Ghana",
      image: "/images/wli-falls.png",
    },
    {
      id: 4,
      title: "Kwame Nkrumah Museum",
      location: "Ghana",
      image: "/images/kwame-nkrumah-museum.png",
    },
    {
      id: 5,
      title: "Afadja Mountain",
      location: "Ghana",
      image: "/images/afadja-mount.png",
    },
    {
      id: 6,
      title: "Independence Square",
      location: "Ghana",
      image: "/images/independence-square.png",
    },
  ];

  const loopTours = [...tours, ...tours];

  return (
    <section id="featured-tours" className="py-20 bg-gray-50 overflow-hidden">
      {/* HEADER */}
      <div data-aos="fade-up" className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-600">
          Trending Destinations
        </h2>
        <p className="text-gray-600 mt-2">
          Explore beautiful tourist locations around Ghana
        </p>
      </div>

      {/* MARQUEE */}
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4 md:gap-6 w-max"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {loopTours.map((tour, index) => (
            <div
              key={index}
              className="relative w-40 sm:w-52 md:w-64 lg:w-72 aspect-[4/5] flex-shrink-0 rounded-2xl overflow-hidden shadow-lg group"
            >
              {/* IMAGE */}
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/30" />

              {/* TEXT */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg font-bold">{tour.title}</h3>
                <p className="text-sm text-gray-200">{tour.location}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedTours;