import React from "react";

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
      id: 5,
      title: "independence Square",
      location: "Ghana",
      image: "/images/independence-square.png",
    },
  ];

  // duplicate for seamless loop
  const loopTours = [...tours, ...tours];

  return (
    <section id="featured-tours" className="relative py-20 bg-gray-50 overflow-hidden">
      {/* HEADER */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-600">
          Trending Destinations
        </h2>
        <p className="text-gray-600 mt-2">
          Explore beautiful tourist locations around the world
        </p>
      </div>

      {/* MARQUEE WRAPPER */}
      <div className="relative w-full overflow-hidden">
        {/* ANIMATED TRACK */}
        <div className="flex gap-6 w-max animate-marquee">
          {loopTours.map((tour, index) => (
            <div
              key={index}
              className="relative min-w-45 sm:min-w-55 md:min-w-65 lg:min-w-70 
             h-60 sm:h-75 md:h-85 lg:h-95 
             rounded-2xl overflow-hidden shadow-lg group"
            >
              {/* IMAGE */}
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/30" />

              {/* TEXT ON IMAGE */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="text-lg font-bold">{tour.title}</h3>
                <p className="text-sm text-gray-200">{tour.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;
