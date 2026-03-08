import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../../store/auth";
import { useState } from "react";

export const Sidebar = ({ data: user }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = useSelector(state => state.auth.role);

  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(authActions.logout());
    localStorage.clear();
    navigate("/login");
  };

  const userTabs = [
    { name: "Favourites", path: "/profile/favourites" },
    { name: "Order History", path: "/profile/orders" },
    { name: "Settings", path: "/profile/settings" }
  ];

  const adminTabs = [
    { name: "All Orders", path: "/admin/orders" },
    { name: "Add Book", path: "/admin/add-book" },
    { name: "Settings", path: "/profile/settings" }
  ];

  const tabs = role === "admin" ? adminTabs : userTabs;

  return (
    <>
      {/* 🔥 Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-gray-900 text-white p-4">
        {/* <h2 className="text-lg font-semibold">Dashboard</h2> */}
        <button
          onClick={() => setIsOpen(true)}
          className="text-2xl"
        >
          ☰
        </button>
      </div>

      {/* 🔥 Overlay (Mobile) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        />
      )}

      {/* 🔥 Sidebar */}
      <div
        className={`
          fixed md:static top-0 left-0 z-50
          bg-gray-900 text-white w-72 min-h-screen p-6 shadow-lg flex flex-col
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* Close Button (Mobile) */}
        <div className="md:hidden flex justify-end mb-4">
          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl"
          >
            ✕
          </button>
        </div>

        {/* USER INFO */}
        <div className="flex flex-col items-center border-b border-gray-700 pb-6">

          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-yellow-400 mb-4">
            <img
              src={user?.user?.avatar || "https://via.placeholder.com/150"}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>

          <h3 className="text-xl font-semibold">
            {user?.user?.username || "Username"}
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            {user?.user?.email || "email@example.com"}
          </p>
        </div>

        {/* MENU */}
        <div className="mt-8 flex flex-col space-y-3 flex-grow">

          {tabs.map((tab, index) => (
            <NavLink
              key={index}
              to={tab.path}
              onClick={() => setIsOpen(false)} // close on click (mobile)
              className={({ isActive }) =>
                `px-4 py-2 rounded transition duration-300 ${
                  isActive
                    ? "bg-yellow-400 text-black font-semibold"
                    : "hover:bg-gray-800 hover:text-yellow-400"
                }`
              }
            >
              {tab.name}
            </NavLink>
          ))}

        </div>

        {/* LOGOUT */}
        <div className="mt-auto pt-6 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 transition py-2 rounded font-semibold"
          >
            Logout
          </button>
        </div>

      </div>
    </>
  );
};