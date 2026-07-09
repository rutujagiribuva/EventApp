function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
  ];

  return (
    <section
      id="gallery"
      className="bg-gray-100 py-16 px-5"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        Gallery
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300"
          >
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
              className="h-72 w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;

