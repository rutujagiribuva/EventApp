function Events() {
  const events = [
    {
      title: "Music Concert",
      date: "15 June 2026",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    },
    {
      title: "Wedding Event",
      date: "22 June 2026",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865",
    },
    {
      title: "Corporate Meeting",
      date: "30 June 2026",
      image:
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
    },
  ];

  return (
    <section
      id="events"
      className="max-w-6xl mx-auto py-16 px-5"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        Upcoming Events
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300"
          >
            <img
              src={event.image}
              alt={event.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-2xl font-semibold">
                {event.title}
              </h3>

              <p className="text-gray-600 mt-2">
                📅 {event.date}
              </p>

              <button className="mt-5 bg-yellow-400 text-black px-5 py-2 rounded-lg hover:bg-yellow-500 transition font-semibold">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Events;