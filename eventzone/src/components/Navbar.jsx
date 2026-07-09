function Navbar() {
  return (
    <nav className="bg-black text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Eventify</h1>

        <ul className="flex gap-6">
          <li className="hover:text-yellow-400 cursor-pointer">
            Home
          </li>

          <li className="hover:text-yellow-400 cursor-pointer">
            Events
          </li>

          <li className="hover:text-yellow-400 cursor-pointer">
            Gallery
          </li>

          <li className="hover:text-yellow-400 cursor-pointer">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;