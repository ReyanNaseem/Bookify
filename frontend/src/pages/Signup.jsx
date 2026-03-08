import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://bookify-online-store.vercel.app/api/v1/users/register",
        formData
      );

      console.log(res.data);
      // localStorage.setItem("token", res.data.token);
      alert(res.data.message);
    } catch (error) {
      console.log("Signup error:", error.response.data.message);
    }
  };

  return (
    <section className="bg-gray-950 min-h-screen flex justify-center items-center px-4">
      <div className="bg-gray-900 text-white p-8 rounded-lg shadow-lg w-full max-w-md">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6 text-center">
          Create <span className="text-yellow-400">Account</span>
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Username */}
          <div>
            <label className="block mb-1 text-sm">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your username"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your password"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-1 text-sm">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-2 rounded bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter your address"
            ></textarea>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-2 rounded font-semibold hover:bg-yellow-500 transition duration-300"
          >
            Signup
          </button>
        </form>

        {/* Login Link */}
        <p className="text-sm text-center mt-6 text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-yellow-400 hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
};