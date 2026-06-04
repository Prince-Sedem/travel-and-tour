import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

function Hero() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  // 🎥 VIDEO SLIDES
  const videos = [
    "/videos/4879987-uhd_3840_2160_25fps_1.mp4",
    "/videos/13046977_3840_2160_30fps_1.mp4",
    "/videos/20516829-uhd_3840_2160_25fps_1.mp4",
  ];

  const [currentVideo, setCurrentVideo] = useState(0);

  // ⏱️ change video every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 📊 trigger count animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStartCount(true);
      },
      { threshold: 0.4 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 🎥 VIDEO SLIDER BACKGROUND */}
      {videos.map((video, index) => (
        <video
          key={index}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentVideo ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={video} type="video/mp4" />
        </video>
      ))}

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
        {/* TAG */}
        <p className="inline-block bg-white/10 backdrop-blur px-5 py-2 rounded-full text-sm tracking-widest uppercase mb-6">
          Explore The World With Us
        </p>

        {/* HEADING */}
        <h1 data-aos="zoom-in" className="text-5xl md:text-7xl mt-5 font-extrabold leading-tight">
          Tour
          <span className="block text-blue-600">With Us</span>
        </h1>

        {/* DESCRIPTION */}
        <p data-aos="fade-up" className="mt-6 text-lg text-gray-200 max-w-2xl mx-auto">
          Experience unforgettable journeys, luxury escapes, and curated tours
          designed for every kind of traveler.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
          <a
            href="#featured-tours"
            data-aos="fade-up"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full font-semibold transition"
          >
            Explore Tours
          </a>

          <a
            href="#book"
            data-aos="fade-up"
            className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold transition"
          >
            Book Now
          </a>
        </div>

        {/* 📊 COUNT UP STATS */}
        <div data-aos="fade-up" className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <h2 className="text-4xl font-bold">
              {startCount && <CountUp end={15000} duration={3} />}+
            </h2>
            <p className="text-gray-300 mt-2">Happy Travelers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">
              {startCount && <CountUp end={120} duration={3} />}+
            </h2>
            <p className="text-gray-300 mt-2">Destinations</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">
              {startCount && <CountUp end={10} duration={3} />}+
            </h2>
            <p className="text-gray-300 mt-2">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
