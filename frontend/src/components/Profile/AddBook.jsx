import { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export const AddBook = () => {

  const role = useSelector((state) => state.auth.role);

  const [formData, setFormData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: ""
  });

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "https://bookify-online-store.vercel.app/api/v1/users/addBook",
        {
          ...formData,
          price: Number(formData.price) // ensure number type
        },
        { headers }
      );

      alert("Book added successfully 📚");

      // Reset form
      setFormData({
        url: "",
        title: "",
        author: "",
        price: "",
        desc: "",
        language: ""
      });

    } catch (error) {
      console.error(error);
      alert("Failed to add book ❌");
    }
  };

  if (role !== "admin") {
    return (
      <div className="text-white p-10 text-center text-xl">
        Access Denied ❌
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-white p-8">

      <h2 className="text-3xl font-bold mb-8">
        Add New Book
      </h2>

      <div className="max-w-2xl bg-gray-900 p-6 rounded-lg shadow-lg">

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Image URL */}
          <input
            type="text"
            name="url"
            placeholder="Image URL"
            value={formData.url}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          {/* Author */}
          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={formData.author}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          {/* Price */}
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          {/* Language */}
          <input
            type="text"
            name="language"
            placeholder="Language"
            value={formData.language}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          {/* Description */}
          <textarea
            name="desc"
            placeholder="Book Description"
            value={formData.desc}
            onChange={handleChange}
            rows="4"
            required
            className="w-full bg-gray-800 p-3 rounded focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded hover:bg-yellow-500 transition"
          >
            Add Book
          </button>

        </form>

      </div>
    </div>
  );
};