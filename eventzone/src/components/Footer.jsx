function Footer() {
  return (
    <footer className="bg-black text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-2xl font-bold mb-2">
          Eventify
        </h2>

        <p className="text-gray-400">
          Making Every Event Memorable 🎉
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <a href="#home" className="hover:text-yellow-400">
            Home
          </a>

          <a href="#events" className="hover:text-yellow-400">
            Events
          </a>

          <a href="#gallery" className="hover:text-yellow-400">
            Gallery
          </a>

          <a href="#register" className="hover:text-yellow-400">
            Register
          </a>
        </div>

        <hr className="my-4 border-gray-700" />

        <p className="text-gray-500 text-sm">
          © 2026 Eventify | All Rights Reserved
        </p>

      </div>
    </footer>
  );
}

export default Footer;