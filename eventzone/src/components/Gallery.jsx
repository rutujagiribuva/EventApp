{/* Gallery */}
    function Gallery() {

  const images = [
    "https://unsplash.com/photos/band-performing-on-stage-in-front-of-people-mye4041WZS5",

    "https://unsplash.com/photos/elegant-wedding-venue-with-chandeliers-and-floral-arrangements-AzvGCVHGPCE",

    "https://unsplash.com/photos/people-sitting-on-chairs-rE9vgD_TXgM",
  ];

  return (
      <section className="bg-gray-100 py-16 px-5">

        <h2 className="text-4xl font-bold text-center mb-10">  
          Gallery
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">  

          {events.map((item, index) => (
            <img
              key={index}
              src={item.image}
              alt=""
              className="rounded-xl h-72 w-full object-cover"  
            />
          ))}

        </div>

      </section>

  );
}

export default Gallery;