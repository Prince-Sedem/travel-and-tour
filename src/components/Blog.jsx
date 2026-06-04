function Blog() {
  const blogs = [
    {
      id: 1,
      title: "Top 10 Places To Visit In Ghana",
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200&auto=format&fit=crop",
      category: "Travel Guide",
      date: "May 2026",
      description:
        "Explore breathtaking destinations across Ghana from Cape Coast to Mole National Park.",
      link: "https://example.com/blog/ghana-travel-guide",
    },
    {
      id: 2,
      title: "Dubai Travel Tips For First-Time Visitors",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
      category: "Travel Tips",
      date: "May 2026",
      description:
        "Everything you need to know before visiting Dubai including culture, transport, and budgeting.",
      link: "https://example.com/blog/dubai-tips",
    },
    {
      id: 3,
      title: "How To Plan The Perfect Vacation",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
      category: "Vacation",
      date: "May 2026",
      description:
        "Learn how to choose destinations, budget wisely, and create unforgettable travel memories.",
      link: "https://example.com/blog/perfect-vacation",
    },
  ];

  return (
    <section id="blog" className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADING */}
        <div className="text-center mb-14">
          <p data-aos="fade-up" className="text-blue-600 font-semibold uppercase tracking-widest mb-3">
            Travel Blog
          </p>

          <h2 data-aos="fade-up" className="text-4xl md:text-5xl font-bold text-gray-900">
            Latest Travel Articles
          </h2>

          <p data-aos="fade-up" className="text-gray-600 mt-4 max-w-2xl mx-auto text-base md:text-lg">
            Discover travel tips, destination guides, and inspiring stories from
            around the world.
          </p>
        </div>

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              data-aos="fade-up"
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-7">
                {/* TOP INFO */}
                <div className="flex items-center gap-3 mb-4 text-sm">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium">
                    {blog.category}
                  </span>

                  <span className="text-gray-500">{blog.date}</span>
                </div>

                {/* TITLE */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-snug">
                  {blog.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {blog.description}
                </p>

                {/* READ MORE */}
                <a
                  href={blog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all duration-300"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
