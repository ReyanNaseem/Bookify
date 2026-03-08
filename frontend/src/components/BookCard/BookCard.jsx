import React from "react";
import { Link } from "react-router-dom";

const BookCard = ({ data, favourite, onRemove }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      
      <Link to={`/viewBookDetails/${data._id}`}>
        <img
          src={data.url}
          alt={data.title}
          className="h-56 w-full object-cover"
        />

        <div className="p-4">
          <h3 className="text-lg font-semibold mb-1">{data.title}</h3>
          <p className="text-gray-400 text-sm mb-2">
            by {data.author}
          </p>

          <div className="flex justify-between items-center">
            <span className="text-yellow-400 font-bold">
              ₹{data.price}
            </span>
          </div>
        </div>
      </Link>

      {favourite && (
        <button
          onClick={() => onRemove(data._id)}
          className="bg-yellow-400 w-full text-black px-3 py-2 font-semibold hover:bg-yellow-500 transition"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default BookCard;