import { FaPaperPlane, FaArrowRight } from "react-icons/fa";

function CallToAction() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500">

      {/* FLOATING AIRPLANE */}
      <div className="absolute top-10 -left-40 text-white/10 text-9xl animate-plane">
        ✈
      </div>

      <div className="absolute bottom-10 -right-40 text-white/10 text-8xl animate-plane-reverse">
        ✈
      </div>

      {/* BACKGROUND SHAPES */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300/10 rounded-full blur-3xl"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">

        <p className="uppercase tracking-[5px] text-blue-100 font-semibold mb-4">
          Start Your Journey
        </p>

        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Ready to Explore the World
          <span className="block text-cyan-200">
            With Unforgettable Experiences?
          </span>
        </h2>

        <p className="mt-6 text-blue-100 text-lg max-w-2xl mx-auto">
          Book your next adventure today and discover breathtaking destinations,
          guided tours, and lifetime memories with us.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">

          <button className="flex items-center gap-3 bg-white text-blue-700 font-semibold px-8 py-4 rounded-full hover:bg-blue-50 transition shadow-xl">
            Book Now
            <FaPaperPlane />
          </button>

          <button className="flex items-center gap-3 border border-white px-8 py-4 rounded-full hover:bg-white hover:text-blue-700 transition font-semibold">
            Explore Tours
            <FaArrowRight />
          </button>

        </div>
      </div>

      {/* ANIMATION */}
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

export default CallToAction;