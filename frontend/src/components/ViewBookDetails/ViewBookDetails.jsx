import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Loader } from "../Loader/Loader";
import { FaShoppingCart, FaHeart, FaEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import { useSelector } from "react-redux";

export const ViewBookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBook = async () => {
    try {
      const res = await axios.get(
        `https://bookify-online-store.vercel.app/api/v1/users/getBook/${id}`
      );
      setBook(res.data.data);
    } catch (error) {
      console.error("Error fetching book:", error);
    } finally {
      setLoading(false);
    }
  };

  const isLoggedin = useSelector((state)=> state.auth.isLoggedIn);
  const role = useSelector((state)=> state.auth.role);

  useEffect(() => {
    fetchBook();

  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="bg-gray-950 text-white min-h-screen flex justify-center items-center">
        <p className="text-lg">Book not found.</p>
      </div>
    );
  }

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id
  }

  const handleFav = async()=>{
    try {
        const res = await axios.post('http://localhost:8080/api/v1/users/addBookToFav', {}, {headers})
        // alert(res.data.message);
        alert(res.data.message);
    } catch (error) {
        alert(error.response.data.message || 'An error occurred while adding book to favourites');
    }
  }

  const handleCard = async()=>{
    try {
        const res = await axios.put('http://localhost:8080/api/v1/users/addToCart', {}, {headers})
        alert(res.data.message);
    } catch (error) {
        alert(error.response.data.message || 'An error occurred while adding book to cart');
    }
  }

  const handledelete = async()=>{
    try {
        const res = await axios.delete('http://localhost:8080/api/v1/users/deleteBook', {headers})
        alert(res.data.message);
        navigate("/allBooks");
    } catch (error) {
        alert(error.response.data.message || 'An error occurred while deleting the book');
    }
  }

  return (
    <section className="bg-gray-950 text-white min-h-screen py-16">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
        
        {/* Book Image */}
        <div className="flex justify-center">
          <img
            src={book.url}
            alt={book.title}
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </div>

        {/* Book Info */}
        <div className="relative">

          {/* 🔥 Action Icons */}
          {isLoggedin && role === "admin" && (
            <div className="absolute right-0 top-0 flex gap-4 text-2xl">
              
              <button onClick={() => navigate(`/admin/update-book/${id}`)} className="text-gray-400 bg-white w-10 h-10 flex items-center justify-center rounded-full hover:text-yellow-400 transition duration-300">
                <FaEdit />
              </button>

              <button onClick={handledelete} className="text-gray-400 bg-white w-10 h-10 flex items-center justify-center rounded-full hover:text-red-500 transition duration-300">
                <MdOutlineDelete />
              </button>

            </div>
          )}

          {isLoggedin && role === "user" && (
            <div className="absolute right-0 top-0 flex gap-4 text-2xl">
              
              <button onClick={handleCard} className="text-gray-400 bg-white w-10 h-10 flex items-center justify-center rounded-full hover:text-yellow-400 transition duration-300">
                <FaShoppingCart />
              </button>

              <button onClick={handleFav} className="text-gray-400 bg-white w-10 h-10 flex items-center justify-center rounded-full hover:text-red-500 transition duration-300">
                <FaHeart />
              </button>

            </div>
          )}

          <h2 className="text-4xl font-bold mb-4 pr-20">
            {book.title}
          </h2>

          <p className="text-gray-400 text-lg mb-2">
            by <span className="text-yellow-400">{book.author}</span>
          </p>

          <p className="text-gray-300 mb-6">
            {book.desc}
          </p>

          <div className="space-y-2 mb-6">
            <p>
              <span className="font-semibold">Language:</span> {book.language}
            </p>
            <p>
              <span className="font-semibold">Price:</span>{" "}
              <span className="text-yellow-400 font-bold">
                ₹{book.price}
              </span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};