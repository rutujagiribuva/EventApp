function Hero() {
  const scrollToEvents = () => {
    document
      .getElementById("events")
      .scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="h-screen bg-[url('https://images.unsplash.com/photo-1511578314322-379afb476865')] bg-cover bg-center flex items-center justify-center"
    >
      <div className="bg-black/60 p-10 rounded-xl text-center text-white max-w-2xl shadow-2xl">

        <h1 className="text-5xl md:text-6xl font-bold mb-5">
          Welcome to Eventify
        </h1>

        <p className="text-lg md:text-xl mb-8">
          Make your events memorable with amazing planning,
          professional management, and unforgettable experiences.
        </p>

        <button
          onClick={scrollToEvents}
          className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition duration-300 shadow-lg"
        >
          Explore Events
        </button>

      </div>
    </section>
  );
}

export default Hero;