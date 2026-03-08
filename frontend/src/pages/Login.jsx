import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authActions } from "../store/auth";
import axios from "axios";
import { useDispatch } from "react-redux";

export const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
        "https://bookify-online-store.vercel.app/api/v1/users/login",
        formData
      );

      console.log(res.data);
      dispatch(authActions.login());
      dispatch(authActions.changeRole(res.data.user.role));

      localStorage.setItem("id", res.data.user._id);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      alert(res.data.message);

      navigate("/"); // Redirect to home
    } catch (error) {
      console.log("Login error:", error.response.data.message);
      // alert("Invalid credentials!");
    }
  };

  return (
    <section className="bg-gray-950 min-h-screen flex justify-center items-center px-4">
      <div className="bg-gray-900 text-white p-8 rounded-lg shadow-lg w-full max-w-md">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6 text-center">
          Welcome <span className="text-yellow-400">Back</span>
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-2 rounded font-semibold hover:bg-yellow-500 transition duration-300"
          >
            Login
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-sm text-center mt-6 text-gray-400">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-yellow-400 hover:underline"
          >
            Signup here
          </Link>
        </p>
      </div>
    </section>
  );
};