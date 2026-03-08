import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import BookCard from "../components/BookCard/BookCard";

export const AllBooks = () => {
  const [data, setData] = useState();
    useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await axios.get(
            "https://bookify-online-store.vercel.app/api/v1/users/getAllBook"
          );
          // console.log(response.data.data);
          setData(response.data.data);
        } catch (error) {
          console.error("Error fetching recent books:", error);
        }
      }
      fetchData();
    }, []);

  return (
    <section className="bg-gray-950 text-white min-h-screen py-16">
      <div className="container mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-10">
          All <span className="text-yellow-400">Books</span>
        </h2>

        {/* Books Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {data && data.map((book) => (
            <BookCard data={book} />
          ))}
        </div>

      </div>
    </section>
  );
};