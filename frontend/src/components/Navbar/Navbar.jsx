import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { authActions } from "../../store/auth";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(authActions.logout());
    localStorage.clear();
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yellow-400">
          Bookify
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-lg items-center">

          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/allBooks" className="hover:text-yellow-400">All Books</Link>

          {isLoggedIn && (
            <>
              <Link to="/cart" className="hover:text-yellow-400">Cart</Link>
              {role === "admin" ? (
                <Link to="/admin" className="hover:text-yellow-400">Admin Panel</Link>
              ) : (
                <Link to="/profile" className="hover:text-yellow-400">Profile</Link>
              )}
            </>
          )}

          {!isLoggedIn && (
            <>
              <Link to="/login" className="hover:text-yellow-400">
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-yellow-400 text-black px-4 py-1 rounded hover:bg-yellow-500"
              >
                Signup
              </Link>
            </>
          )}

          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4 text-lg">
          
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/allBooks" onClick={() => setIsOpen(false)}>All Books</Link>

          {isLoggedIn && (
            <>
              <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
              <Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link>
            </>
          )}

          {!isLoggedIn && (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/signup" onClick={() => setIsOpen(false)}>Signup</Link>
            </>
          )}

          {isLoggedIn && (
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="block bg-red-500 px-4 py-2 rounded"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};