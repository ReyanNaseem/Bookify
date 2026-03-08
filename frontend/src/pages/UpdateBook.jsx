import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const UpdateBook = () => {

  const { id } = useParams(); // we still use param for navigation
  const navigate = useNavigate();
  const role = useSelector((state) => state.auth.role);

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: ""
  });

  // ✅ Headers (IMPORTANT — bookid in headers)
  const headers = {
    id: localStorage.getItem("id"),
    bookid: id,
    Authorization: `Bearer ${localStorage.getItem("token")}`
  };

  // ✅ Fetch book data
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(
          `https://bookify-online-store.vercel.app/api/v1/users/getBook/${id}`
        );

        const book = response.data.data;

        setFormData({
          url: book.url,
          title: book.title,
          author: book.author,
          price: book.price,
          desc: book.desc,
          language: book.language
        });

        setLoading(false);

      } catch (error) {
        console.error(error);
      }
    };

    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Update function according to your controller
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {

      await axios.put(
        "https://bookify-online-store.vercel.app/api/v1/users/updateBook",
        {
          ...formData,
          price: Number(formData.price)
        },
        { headers }
      );

      alert("Book updated successfully ✏️");

      navigate(`/viewBookDetails/${id}`); // change if needed

    } catch (error) {
      console.error(error);
      alert("Update failed ❌");
    }
  };

  // Admin protection
  if (role !== "admin") {
    return (
      <div className="text-white p-10 text-center text-xl">
        Access Denied ❌
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-white p-10 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-white p-8">

      <h2 className="text-3xl font-bold mb-8">
        Update Book
      </h2>

      <div className="max-w-2xl bg-gray-900 p-6 rounded-lg shadow-lg">

        <form onSubmit={handleUpdate} className="space-y-5">

          <input
            type="text"
            name="url"
            value={formData.url}
            onChange={handleChange}
            required
            placeholder="Image URL"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Book Title"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
            placeholder="Author Name"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Price"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            name="language"
            value={formData.language}
            onChange={handleChange}
            required
            placeholder="Language"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <textarea
            name="desc"
            rows="4"
            value={formData.desc}
            onChange={handleChange}
            required
            placeholder="Description"
            className="w-full bg-gray-800 p-3 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded hover:bg-yellow-500 transition"
          >
            Update Book
          </button>

        </form>

      </div>
    </div>
  );
};