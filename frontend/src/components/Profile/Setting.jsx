import axios from "axios";
import { useEffect, useState } from "react";
import { Loader } from "../Loader/Loader";
// import { Loader } from "../components/Loader/Loader";

export const Setting = () => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const [formData, setFormData] = useState({
    username: "",
    address: ""
  });

  // Fetch User Info
  const fetchUser = async () => {
    try {
      const response = await axios.post(
        "https://bookify-online-store.vercel.app/api/v1/users/getUser",
        {},
        { headers }
      );

      setUser(response.data.user);

      setFormData({
        username: response.data.user.username,
        address: response.data.user.address
      });

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Update User
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `https://bookify-online-store.vercel.app/api/v1/users/updateAddress/${user._id}`,
        formData,
        { headers }
      );

      alert("Profile updated successfully 🎉");

    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-white p-8">
      <h2 className="text-3xl font-bold mb-8">Settings</h2>

      <div className="max-w-xl bg-gray-900 p-6 rounded-lg shadow-lg">
        <form onSubmit={handleUpdate} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block mb-1 text-gray-400">Username</label>

            <input
              type="text"
              name="username"
              value={formData.username}
              readOnly
              className="w-full bg-gray-800 p-2 rounded opacity-70 cursor-not-allowed"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-1 text-gray-400">Address</label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full bg-gray-800 p-2 rounded outline-none focus:ring-2 focus:ring-yellow-400"
              rows="3"
            />
          </div>

          {/* Email (Read Only) */}
          <div>
            <label className="block mb-1 text-gray-400">Email</label>

            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full bg-gray-800 p-2 rounded opacity-70 cursor-not-allowed"
            />
          </div>

          {/* Update Button */}
          <button
            type="submit"
            className="bg-yellow-400 text-black px-6 py-2 rounded font-semibold hover:bg-yellow-500 transition w-full"
          >
            Update Address
          </button>
        </form>
      </div>
    </div>
  );
};