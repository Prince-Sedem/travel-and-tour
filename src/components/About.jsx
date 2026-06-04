import {FaGlobeAfrica, FaMapMarkedAlt, FaUsers, FaAward,} from "react-icons/fa";

function About() {


  return (
    <section id="about" className="relative py-24 bg-gray-100 overflow-hidden">
      {/* TOP BACKGROUND BLUR SHAPE */}
      <div className="absolute -top-40 -right-40 w-100 h-100 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT IMAGE SIDE */}
        <div data-aos="fade-up" className="relative">
          <img
            src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=2070&auto=format&fit=crop"
            alt="Tour guide"
            className="w-full h-100 rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div data-aos="fade-up">
          <p className="text-blue-600 text-xl font-semibold uppercase tracking-widest mb-3">
            About Us
          </p>

          <p  data-aos="fade-up" className="mt-6 text-gray-600 text-lg leading-relaxed">
            We are a premium travel and tourist experience company dedicated to
            helping you explore the most beautiful destinations with ease,
            comfort, and unforgettable memories. From historical landmarks to
            nature adventures, we make every journey special.
          </p>

          {/* FEATURES */}
          <div data-aos="fade-up" className="mt-10 grid sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <FaGlobeAfrica className="text-blue-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Global Tours</h4>
                <p className="text-gray-600 text-sm">
                  Explore destinations across Africa and beyond.
                </p>
              </div>
            </div>

            <div data-aos="fade-up" className="flex items-start gap-4">
              <FaMapMarkedAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Curated Sites</h4>
                <p className="text-gray-600 text-sm">
                  Handpicked tourist destinations for best experience.
                </p>
              </div>
            </div>

            <div data-aos="fade-up" className="flex items-start gap-4">
              <FaUsers className="text-blue-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Expert Guides</h4>
                <p className="text-gray-600 text-sm">
                  Professional guides for safe and rich experiences.
                </p>
              </div>
            </div>

            <div data-aos="fade-up" className="flex items-start gap-4">
              <FaAward className="text-blue-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Top Rated</h4>
                <p className="text-gray-600 text-sm">
                  Trusted by thousands of happy travelers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
