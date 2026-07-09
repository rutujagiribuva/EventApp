import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Registration Successful 🎉");

    setForm({
      name: "",
      email: "",
      phone: "",
      event: "",
    });
  };

  return (
    <section
      id="register"
      className="py-16 px-5 bg-white"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        Register Now
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto shadow-lg p-8 rounded-xl bg-gray-50"
      >
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-5"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-5"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Mobile Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-5"
          required
        />

        <select
          name="event"
          value={form.event}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-5"
          required
        >
          <option value="">Select Event</option>
          <option>Music Concert</option>
          <option>Wedding Event</option>
          <option>Corporate Meeting</option>
        </select>

        <button
          type="submit"
          className="bg-black text-white w-full py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Register
        </button>
      </form>
    </section>
  );
}

export default Register;