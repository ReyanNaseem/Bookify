import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import BookCard from "../BookCard/BookCard";
import { Loader } from "../Loader/Loader.jsx";

export const RecentlyAdded = () => {
  const [data, setData] = useState();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://bookify-online-store.vercel.app/api/v1/users/getRecentBooks"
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
    <section className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">
            Recently <span className="text-yellow-400">Added</span>
          </h2>

          <Link
            to="/allBooks"
            className="text-yellow-400 hover:underline text-sm"
          >
            View All
          </Link>
        </div>

        {!data && <div className="flex justify-center items-center h-64"><Loader /></div>}
        {/* Books Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {
          data && data.map((book, ind) => (
            <div key={ind}>
              <BookCard data={book} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};