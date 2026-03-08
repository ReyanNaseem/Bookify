import axios from "axios";
import { useEffect, useState } from "react";
// import { Loader } from "../components/Loader/Loader";
import { Link } from "react-router-dom";
import { Loader } from "../Loader/Loader";

export const UserOrderHistory = () => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "https://bookify-online-store.vercel.app/api/v1/users/getOrderHistory",
        { headers }
      );

      setOrders(response.data.data || []);
      console.log("Fetched orders:", response.data.data);

    } catch (error) {
      console.error("Order fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-white p-6">

      <h2 className="text-3xl font-bold mb-8">
        Order History
      </h2>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-lg">
          No orders found 📦
        </p>
      ) : (

        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-gray-900 rounded-lg overflow-hidden">

            <thead className="bg-gray-800">
              <tr>
                <th className="p-4 text-left">S.No</th>
                <th className="p-4 text-left">Book Name</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Mode</th>
              </tr>
            </thead>

            <tbody>

              {orders.map((order, index) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-800 hover:bg-gray-800 transition"
                >

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={order.book.url}
                      alt={order.book.title}
                      className="h-12 w-10 object-cover rounded"
                    />

                    <Link
                      to={`/viewBookDetails/${order.book._id}`}
                      className="hover:text-yellow-400"
                    >
                      {order.book.title}
                    </Link>
                  </td>

                  <td className="p-4 text-yellow-400 font-semibold">
                    ₹{order.book.price}
                  </td>

                  <td className="p-4 text-green-400 font-semibold">
                    {order.status}
                  </td>

                  <td className="p-4 text-blue-400 font-semibold">
                    COD
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};