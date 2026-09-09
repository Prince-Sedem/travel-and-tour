import { useState } from "react";
import {
  FaMapMarkedAlt,
  FaCalendarAlt,
  FaUsers,
  FaCamera,
} from "react-icons/fa";

function BookingForm() {
  const [formData, setFormData] = useState({
    location: "",
    visitDate: "",
    visitors: "",
    activity: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = () => {
    if (
      !formData.location ||
      !formData.visitDate ||
      !formData.visitors ||
      !formData.activity
    ) {
      alert("Please complete all booking details.");
      return;
    }

    setLoading(true);

    const message = `Hello, I would like to book a tourist site visit.

Tourist Site: ${formData.location}
Visit Date: ${formData.visitDate}
Visitors: ${formData.visitors}
Activity: ${formData.activity}`;

    const encodedMessage = encodeURIComponent(message);

    // WhatsApp number
    const phoneNumber = "12023691562";

    // Detect mobile devices
    const isMobile =
      /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(
        navigator.userAgent
      );

    /*
      On mobile:
      Use the WhatsApp app scheme first.

      On desktop:
      Use WhatsApp Web.
    */
    const whatsappAppUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
    const whatsappWebUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    setSuccess(true);

    /*
      Give the success animation a short moment,
      then redirect directly rather than opening a popup.
    */
    setTimeout(() => {
      if (isMobile) {
        // Try opening the WhatsApp application
        window.location.href = whatsappAppUrl;

        /*
          If WhatsApp isn't installed, fall back to WhatsApp Web.
          The timeout gives the app a chance to open first.
        */
        setTimeout(() => {
          window.location.href = whatsappWebUrl;
        }, 1200);
      } else {
        // Desktop / laptop
        window.location.href = whatsappWebUrl;
      }

      setLoading(false);
      setSuccess(false);
    }, 500);
  };

  return (
    <section
      id="book"
      className="relative min-h-screen flex items-center overflow-hidden py-10"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/images/pexels-stasknop-1494449.jpg"
          className="w-full h-full object-cover"
          alt="Tourist"
        />

        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* SUCCESS OVERLAY */}
      {success && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[30px] p-10 text-center shadow-2xl animate-bounce">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold">
              Booking Request Ready!
            </h2>

            <p className="text-gray-500 mt-2">
              Opening WhatsApp...
            </p>
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">

        {/* LEFT FORM */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[35px] p-8 shadow-2xl">

          {/* HEADER */}
          <div className="mb-8">
            <p
              data-aos="fade-up"
              className="text-blue-400 uppercase tracking-[4px] text-sm font-semibold mb-3"
            >
              Explore Tourist Sites
            </p>

            <h2
              data-aos="fade-up"
              className="text-4xl font-bold text-white leading-tight"
            >
              Plan Your Next
              <span className="block text-blue-400">
                Tourist Experience
              </span>
            </h2>
          </div>

          {/* FORM GRID */}
          <div
            data-aos="fade-up"
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >

            {/* SITE */}
            <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4">
              <label className="text-sm text-gray-300">
                Tourist Site
              </label>

              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="bg-transparent w-full text-white font-semibold outline-none"
              >
                <option value="" className="text-black">
                  Select Site
                </option>

                <option className="text-black">
                  Cape Coast Castle
                </option>

                <option className="text-black">
                  Kakum National Park
                </option>

                <option className="text-black">
                  Mole National Park
                </option>

                <option className="text-black">
                  Wli Waterfalls
                </option>

                <option className="text-black">
                  Labadi Beach
                </option>
              </select>
            </div>

            {/* DATE */}
            <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4">
              <label className="text-sm text-gray-300">
                Visit Date
              </label>

              <input
                type="date"
                name="visitDate"
                value={formData.visitDate}
                onChange={handleChange}
                className="bg-transparent w-full text-white font-semibold outline-none"
              />
            </div>

            {/* VISITORS */}
            <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4">
              <label className="text-sm text-gray-300">
                Visitors
              </label>

              <select
                name="visitors"
                value={formData.visitors}
                onChange={handleChange}
                className="bg-transparent w-full text-white font-semibold outline-none"
              >
                <option value="" className="text-black">
                  Select
                </option>

                <option className="text-black">
                  1 Visitor
                </option>

                <option className="text-black">
                  2 Visitors
                </option>

                <option className="text-black">
                  3 - 5 Visitors
                </option>

                <option className="text-black">
                  6+ Visitors
                </option>
              </select>
            </div>

            {/* ACTIVITY */}
            <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4">
              <label className="text-sm text-gray-300">
                Activity
              </label>

              <select
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                className="bg-transparent w-full text-white font-semibold outline-none"
              >
                <option value="" className="text-black">
                  Select
                </option>

                <option className="text-black">
                  Sightseeing
                </option>

                <option className="text-black">
                  Photography Tour
                </option>

                <option className="text-black">
                  Safari Experience
                </option>

                <option className="text-black">
                  Boat Cruise
                </option>

                <option className="text-black">
                  Guided Tour
                </option>
              </select>
            </div>

            {/* BUTTON */}
            <div
              data-aos="fade-up"
              className="md:col-span-2"
            >
              <button
                onClick={handleBooking}
                disabled={loading}
                className={`w-full py-4 rounded-2xl text-lg font-semibold transition flex items-center justify-center gap-3 shadow-xl ${
                  loading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>

                    Processing...
                  </>
                ) : (
                  "Book Now"
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingForm;

