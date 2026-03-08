import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export const Footer = () => {
  // Quick links array
  const quickLinks = [
    { title: "Home", link: "/" },
    { title: "All Books", link: "/allBooks" },
    { title: "Login", link: "/login" },
    { title: "Signup", link: "/signup" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">
            Bookify
          </h2>
          <p className="text-sm leading-6">
            Your one-stop destination for discovering amazing books.
            Explore, learn, and grow with our curated collection.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.link}
                  className="hover:text-yellow-400 transition duration-300"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Us
          </h3>
          <p className="text-sm mb-2">📍 Pakistan</p>
          <p className="text-sm mb-2">📧 support@bookify.com</p>
          <p className="text-sm mb-4">📞 +92 1234567890</p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Bookify. All Rights Reserved.
      </div>
    </footer>
  );
};