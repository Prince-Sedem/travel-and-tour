import { useState } from "react";
import { FaChevronDown, FaPhoneAlt } from "react-icons/fa";

function FAQ() {
  const faqs = [
    {
      question: "Do I need a visa to visit Ghana?",
      answer:
        "Most international visitors require a visa before traveling to Ghana. We recommend checking with the Ghana Embassy or Consulate in your country for the latest visa requirements.",
    },
    {
      question: "What is the best time to visit Ghana?",
      answer:
        "The best time to visit Ghana is between November and March when the weather is generally dry and ideal for sightseeing, wildlife tours, and beach activities.",
    },
    {
      question: "Is Ghana safe for tourists?",
      answer:
        "Yes, Ghana is widely regarded as one of the safest countries in Africa for tourists. As with any destination, visitors should remain aware of their surroundings and follow local safety guidelines.",
    },
    {
      question: "What are the must-visit tourist attractions in Ghana?",
      answer:
        "Popular destinations include Cape Coast Castle, Kakum National Park, Wli Waterfalls, Mole National Park, Kwame Nkrumah Memorial Park, Independence Square, and Mount Afadja.",
    },
    {
      question: "Can I book guided tours through your company?",
      answer:
        "Absolutely. We offer guided tours, cultural experiences, wildlife safaris, city excursions, and customized travel packages across Ghana.",
    },
    {
      question: "What currency is used in Ghana?",
      answer:
        "The official currency is the Ghanaian Cedi (GHS). Credit cards are accepted at many hotels and restaurants, but carrying some local currency is recommended for smaller purchases.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-gray-50 overflow-hidden">
      {/* BACKGROUND BLURS */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-14">
          <p data-aos="fade-up" className="text-blue-600 uppercase tracking-[4px] font-semibold mb-3">
            Frequently Asked Questions
          </p>

          <h2 data-aos="fade-up" className="text-4xl md:text-5xl font-bold text-gray-900">
            Planning a Trip to
            <span className="block text-blue-600">Ghana?</span>
          </h2>

          <p data-aos="fade-up" className="mt-5 text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions travelers ask before visiting Ghana
            and exploring its beautiful destinations.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>

                <FaChevronDown
                  className={`text-blue-600 transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  activeIndex === index ? "max-h-40 pb-6 px-6" : "max-h-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CONTACT BOX */}
        <div data-aos="fade-up" className="mt-12 bg-blue-600 rounded-3xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>

          <p className="text-blue-100 mb-6">
            Our travel experts are available to help you plan your perfect
            Ghanaian adventure.
          </p>
          <div className="inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-full shadow-lg">
            <FaPhoneAlt className="text-2xl text-green-500" />

            <div data-aos="fade-up" className="text-left">
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Call Us
              </p>

              <a
                href="tel:+233247552111"
                className="font-bold text-sm md:text-lg hover:text-blue-700 transition"
              >
                +233 24 755 2111
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
