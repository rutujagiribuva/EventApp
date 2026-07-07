import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Register from "./components/Register";  
import Footer from "./components/Footer";

function App() {  
  return (
    <div>
      <Navbar />
      <Hero />
      <Events />
      <Gallery />  
      <Register />
      <Footer />
    </div>
  );
}
  
function App() {

  const events = [
    {
      title: "Music Concert",
      date: "15 June 2026",
      image:
        "https://unsplash.com/photos/band-performing-on-stage-in-front-of-people-m1WZS5ye404",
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
    <div>

      {/* Navbar */}
      <nav className="bg-black text-white p-4">
        <div className="max-w-6xl mx-auto flex justify-between">      
          <h1 className="text-2xl font-bold">Eventify</h1>

          <ul className="flex gap-6">
            <li>Home</li>
            <li>Events</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen bg-[url('https://images.unsplash.com/photo-1511578314322-379afb476865')] bg-cover bg-center flex items-center justify-center">

        <div className="text-center text-white bg-black/50 p-10 rounded-xl">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to Eventify
          </h1>

          <p className="text-xl mb-5">
            Make your events memorable
          </p>

          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg">
            Explore Events
          </button>
        </div>

      </section>

      {/* Events */}
      <section className="max-w-6xl mx-auto py-16 px-5">

        <h2 className="text-4xl font-bold text-center mb-10"> .
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-3 gap-8"> 

          {events.map((event, index) => (
            <div
              key={index}
              className="shadow-lg rounded-xl overflow-hidden"
            >
              <img
                src={event.image}
                alt=""
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl font-semibold">
                  {event.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {event.date}
                </p>
              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Gallery */}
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

      {/* Form */}
      <section className="py-16 px-5">

        <h2 className="text-4xl font-bold text-center mb-10">
          Register Now
        </h2>

        <form className="max-w-xl mx-auto shadow-lg p-8 rounded-xl">

          <input
            type="text"
            placeholder="Enter Name"
            className="w-full border p-3 rounded-lg mb-5"
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded-lg mb-5"
          />

          <button className="bg-black text-white w-full py-3 rounded-lg">
            Register
          </button>

        </form>

      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-5">
        <p>© 2026 eventzone | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;