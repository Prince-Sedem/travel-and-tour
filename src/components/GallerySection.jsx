import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);


  useEffect(() => {
    const handleKey = (e) => {
      if (!selectedImage) return;

      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedImage, currentIndex, currentImages]);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % currentImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(currentImages[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + currentImages.length) % currentImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(currentImages[prevIndex]);
  };

  // ================= Images =================
  const airportImages = [
    "/images/airport-pickup.jpg",
    "/images/airport-pickup2.jpg",
    "/images/airport-pickup3.jpg",
    "/images/airport-pickup4.jpg",
    "/images/airport-pickup5.jpg",
    "/images/airport-pickup6.jpg",
    "/images/airport-pickup7.jpg",
    "/images/airport-pickup8.jpg",
  ];

  const nationalmuseumImages = [
    "/images/museum1.jpg",
    "/images/museum.jpg",
    "/images/museum6.jpg",
    "/images/museum3.jpg",
    "/images/museum4.jpg",
    "/images/museum5.jpg",
    "/images/museum7.jpg",
    "/images/museum8.jpg",
  ];

  const kwamenkrumahImages = [
    "/images/kwamenkrumah-park1.jpg",
    "/images/kwamenkrumah-park2.jpg",
    "/images/kwamenkrumah-park3.jpg",
    "/images/kwamenkrumah-park4.jpg",
    "/images/kwamenkrumah-park5.jpg",
    "/images/kwamenkrumah-park6.jpg",
    "/images/kwamenkrumah-park7.jpg",
    "/images/kwamenkrumah-park8.jpg",
  ];
  const independencesquareImages = [
    "/images/independencesquare1.jpg",
    "/images/independencesquare2.jpg",
    "/images/independencesquare3.jpg",
    "/images/independencesquare4.jpg",
    "/images/independencesquare5.jpg",
    "/images/independencesquare6.jpg",
    "/images/independencesquare7.jpg",
    "/images/independencesquare8.jpg",
  ];
  const propertyvisitImages = [
    "/images/property-housing1.jpg",
    "/images/property-housing2.jpg",
    "/images/property-housing3.jpg",
    "/images/property-housing4.jpg",
    "/images/property-housing5.jpg",
    "/images/property-housing6.jpg",
    "/images/property-housing7.jpg",
    "/images/property-housing10.jpg",
  ];
  const capecoastcastleImages = [
    "/images/castle1.jpg",
    "/images/castle2.jpg",
    "/images/castle3.jpg",
    "/images/castle4.jpg",
    "/images/castle5.jpg",
    "/images/castle6.jpg",
    "/images/castle7.jpg",
    "/images/castle8.jpg",
  ];
  const riverparkImages = [
    "/images/ancestral-riverpark1.jpg",
    "/images/ancestral-riverpark2.jpg",
    "/images/ancestral-riverpark3.jpg",
    "/images/ancestral-riverpark4.jpg",
    "/images/ancestral-riverpark5.jpg",
    "/images/ancestral-riverpark6.jpg",
    "/images/ancestral-riverpark7.jpg",
    "/images/ancestral-riverpark8.jpg",
  ];

  // ================= IMAGE GRID =================
  const ImageGrid = ({ images }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((img, index) => (
        <div
          key={index}
          data-aos="fade-up"
          className="overflow-hidden rounded-xl group"
        >
          <img
            src={img}
            alt=""
            className="w-full h-40 object-cover group-hover:scale-110 transition duration-300 cursor-pointer"
            onClick={() => {
              setSelectedImage(img);
              setCurrentIndex(index);
              setCurrentImages(images);
            }}
          />
        </div>
      ))}
    </div>
  );

  return (
    <section id="gallery">
      <div className="bg-gray-900 p-6 md:p-12 space-y-16">
        <h1
          data-aos="fade-up"
          className=" px-4 py-2 rounded-full text-white text-3xl md:text-5xl
            tracking-wide font-bold text-center"
        >
          OUR <span className=" text-blue-600">GALLERY </span>
        </h1>

        {/* Airport Pickups */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Airport Pickups
          </h2>
          <ImageGrid images={airportImages} />
        </div>

        {/* National Museum of Ghana */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            National Museum of Ghana
          </h2>
          <ImageGrid images={nationalmuseumImages} />
        </div>

        {/* Kwame Nkrumah Memorial Park */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Kwame Nkrumah Memorial Park
          </h2>
          <ImageGrid images={kwamenkrumahImages} />
        </div>

        {/* Independence Square */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Independence Square
          </h2>
          <ImageGrid images={independencesquareImages} />
        </div>

        {/* Cape Coast Castle */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Cape Coast Castle
          </h2>
          <ImageGrid images={capecoastcastleImages} />
        </div>
        {/* Property Visit */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Property Visit
          </h2>
          <ImageGrid images={propertyvisitImages} />
        </div>

        {/* River Park */}
        <div>
          <h2
            data-aos="fade-up"
            className="text-white text-2xl md:text-3xl font-bold mb-6"
          >
            Ancestral River Park
          </h2>
          <ImageGrid images={riverparkImages} />
        </div>

        {/* ================= MODAL ================= */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white text-3xl z-50"
            >
              ×
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 text-white text-4xl px-3 py-1 bg-black/50 rounded-full hover:scale-110 transition"
            >
              ‹
            </button>

            {/* Image */}
            <img
              src={selectedImage}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90%] max-h-[85%] rounded-xl shadow-lg"
            />

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 text-white text-4xl px-3 py-1 bg-black/50 rounded-full hover:scale-110 transition"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
