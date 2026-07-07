{/* Form */}
    function Register() {
  return (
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
       );
}

export default Register;