import React from "react";
import { FaStar, FaPen } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United Kingdom",
      flag: "https://flagcdn.com/w40/gb.png",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "The Cape Coast and Kakum tour exceeded my expectations. Everything was perfectly organized and our guide was exceptional.",
    },
    {
      name: "Michael Brown",
      country: "Canada",
      flag: "https://flagcdn.com/w40/ca.png",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "One of the best travel experiences I've ever had. Ghana is beautiful and the team made the journey unforgettable.",
    },
    {
      name: "Amanda Wilson",
      country: "USA",
      flag: "https://flagcdn.com/w40/us.png",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      review:
        "From airport pickup to hotel bookings and guided tours, everything was seamless and professional.",
    },
    {
      name: "David Smith",
      country: "Australia",
      flag: "https://flagcdn.com/w40/au.png",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
      review:
        "The safari experience at Mole National Park was incredible. Highly recommend this company to anyone visiting Ghana.",
    },
  ];

  // Add your Google Form link here
const googleFormLink =
  "https://docs.google.com/forms/d/e/1FAIpQLSd95yt_dcR1KPIKy5dKntnHo5QIrzLmcLKUXE3mNjyON7Nsfg/viewform";

  const sliderTestimonials = [...testimonials, ...testimonials];

  const handleReviewClick = () => {
    window.open(googleFormLink, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative py-20 md:py-24 bg-gray-50 overflow-hidden">
      {/* BACKGROUND BLURS */}
      <div className="absolute top-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-blue-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-sky-200/30 rounded-full blur-3xl"></div>

      {/* FLOATING AIRPLANE */}
      <div className="absolute top-20 -left-20 md:-left-32 text-blue-300 text-4xl md:text-6xl animate-plane z-0">
        ✈
      </div>

      <div className="relative z-10">
        {/* HEADER */}
        <div data-aos="fade-up" className="text-center mb-12 md:mb-16 px-6">
          <p className="text-blue-600 uppercase tracking-[4px] font-semibold mb-3">
            Testimonials
          </p>

          <h2
            data-aos="fade-up"
            className="text-3xl md:text-5xl font-bold text-gray-900"
          >
            What Our Travelers
            <span className="block text-blue-600">Say About Us</span>
          </h2>

          <p
            data-aos="fade-up"
            className="mt-5 text-gray-600 max-w-2xl mx-auto text-sm md:text-base"
          >
            Hear from travelers who have explored Ghana and experienced
            unforgettable adventures with us.
          </p>
        </div>

        {/* SLIDER */}
        <div className="overflow-hidden">
          <div className="flex w-max gap-5 md:gap-8 animate-testimonial">
            {sliderTestimonials.map((item, index) => (
              <div
                key={index}
                className="w-70 sm:w-[320px] md:w-87.5 shrink-0 bg-white/70 backdrop-blur-xl border
                  border-white rounded-3xl md:rounded-[30px] p-6 md:p-8 shadow-lg"
              >
                {/* STARS */}
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                {/* REVIEW */}
                <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                  "{item.review}"
                </p>

                {/* USER */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
                  />

                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">
                      {item.name}
                    </h4>

                    {/* FLAG */}
                    <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                      <img
                        src={item.flag}
                        alt={item.country}
                        className="w-5 h-4 rounded-sm object-cover"
                      />

                      <span>{item.country}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GIVE A REVIEW */}
        <div
          data-aos="fade-up"
          className="mt-14 md:mt-16 text-center px-6"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Have You Traveled With Us?
            </h3>

            <p className="mt-3 text-gray-600 text-sm md:text-base">
              We'd love to hear about your experience. Share your story and
              help other travelers discover their next unforgettable journey.
            </p>

            <button
              onClick={handleReviewClick}
              className="mt-6 inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white
                font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl
                transition-all duration-300 hover:-translate-y-1"
            >
              <FaPen className="text-sm" />
              Give Us a Review
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;