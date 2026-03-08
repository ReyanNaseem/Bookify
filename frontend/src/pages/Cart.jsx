import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader } from "../components/Loader/Loader";

export const Cart = () => {
  const [cartBooks, setCartBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // 🔥 Fetch Cart Books
  const fetchCartBooks = async () => {
    try {
      const response = await axios.get(
        "https://bookify-online-store.vercel.app/api/v1/users/getCart",
        { headers }
      );

      setCartBooks(response.data.data);

      // Calculate total price
      const totalPrice = response.data.data.reduce(
        (acc, book) => acc + book.price,
        0
      );

      setTotal(totalPrice);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  // ❌ Remove from Cart
  const handleRemoveFromCart = async (bookId) => {
  try {
    await axios.put(
      `https://bookify-online-store.vercel.app/api/v1/users/removeFromCart/${bookId}`,
      {},
      {
        headers: {
          id: localStorage.getItem("id"),
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    // 🔥 Update UI instantly
    const updatedCart = cartBooks.filter(
      (book) => book._id !== bookId
    );

    setCartBooks(updatedCart);

    // Recalculate total
    const newTotal = updatedCart.reduce(
      (acc, book) => acc + book.price,
      0
    );

    setTotal(newTotal);

  } catch (error) {
    console.error("Remove failed:", error);
  }
};

  // 🧾 Place Order
  const handlePlaceOrder = async () => {
    try {
      const response = await axios.post(
        "https://bookify-online-store.vercel.app/api/v1/users/placeOrder",
        {
          order: cartBooks, // ✅ backend expects order array
        },
        {
          headers: {
            id: localStorage.getItem("id"),
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      alert("Order placed successfully 🎉");

      // Clear cart UI
      setCartBooks([]);
      setTotal(0);
    } catch (error) {
      console.error("Order failed:", error);
      alert("Order placement failed");
    }
  };

  useEffect(() => {
    fetchCartBooks();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-gray-950 text-white min-h-screen p-6">
      <h2 className="text-3xl font-bold mb-8">My Cart</h2>

      {cartBooks.length === 0 ? (
        <p className="text-gray-400 text-lg">
          Your cart is empty 🛒
        </p>
      ) : (
        <div className="space-y-6">
          {cartBooks.map((book) => (
            <div
              key={book._id}
              className="bg-gray-900 rounded-lg p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={book.url}
                  alt={book.title}
                  className="h-20 w-16 object-cover rounded"
                />

                <div>
                  <Link
                    to={`/viewBookDetails/${book._id}`}
                    className="text-lg font-semibold hover:text-yellow-400"
                  >
                    {book.title}
                  </Link>

                  <p className="text-gray-400 text-sm">
                    by {book.author}
                  </p>

                  <p className="text-yellow-400 font-bold">
                    ₹{book.price}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleRemoveFromCart(book._id)}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Remove
              </button>
            </div>
          ))}

          {/* 🔥 Total Section */}
          <div className="bg-gray-900 p-6 rounded-lg flex justify-between items-center">
            <h3 className="text-xl font-semibold">
              Total: <span className="text-yellow-400">₹{total}</span>
            </h3>

            <button
              onClick={handlePlaceOrder}
              className="bg-yellow-400 text-black px-6 py-3 rounded font-semibold hover:bg-yellow-500 transition"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};