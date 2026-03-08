import { Link } from "react-router-dom";

export const Hero = () => {

  return (
    <section className="bg-gray-950 text-white">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 md:gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Discover Your Next
            <span className="text-yellow-400"> Favorite Book</span>
          </h1>

          <p className="text-gray-300 mb-8 text-lg">
            Explore thousands of books across all genres. 
            From fiction to self-development, find stories that inspire and educate.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="/allBooks"
              className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-500 transition duration-300"
            >
              Browse Books
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
            alt="Books"
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};