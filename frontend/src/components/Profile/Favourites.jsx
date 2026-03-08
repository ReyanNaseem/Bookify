import axios from "axios";
import React, { useEffect, useState } from "react";
import { Loader } from "../Loader/Loader";
import BookCard from "../BookCard/BookCard";

export const Favourites = () => {
  const [favouriteBooks, setFavouriteBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const fetchFavourites = async () => {
    try {
      const response = await axios.get(
        "https://bookify-online-store.vercel.app/api/v1/users/getFavBooks",
        { headers }
      );
      setFavouriteBooks(response.data.data);
    } catch (error) {
      console.error("Error fetching favourites:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavourite = async (bookId) => {
    try {
      await axios.put(
        "https://bookify-online-store.vercel.app/api/v1/users/removeBookFromFav",
        {},
        {
          headers: {
            ...headers,
            bookid: bookId,
          },
        }
      );
      alert("Book removed from favourites");

      // 🔥 Update UI instantly
      setFavouriteBooks((prev) =>
        prev.filter((book) => book._id !== bookId)
      );
    } catch (error) {
      console.error("Remove failed:", error);
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []); // ✅ ONLY RUN ONCE

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-gray-950 text-white min-h-screen p-6">
      <h2 className="text-3xl font-bold mb-8">My Favourite Books</h2>

      {favouriteBooks.length === 0 ? (
        <p className="text-gray-400 text-lg">
          You have no favourite books yet ❤️
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favouriteBooks.map((book) => (
            <BookCard
              key={book._id}
              data={book}
              favourite={true}
              onRemove={handleRemoveFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
};