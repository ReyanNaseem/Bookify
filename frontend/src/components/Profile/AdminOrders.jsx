import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Loader } from "../Loader/Loader";
// import { Loader } from "../components/Loader/Loader";

export const AdminOrders = () => {

  const role = useSelector((state) => state.auth.role);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`
  };

  // ✅ Fetch all orders
  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "https://bookify-online-store.vercel.app/api/v1/users/getAllOrders",
        { headers }
      );

      setOrders(response.data.data);
      setLoading(false);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Update Order Status
  const updateStatus = async (orderId, newStatus) => {
    try {

      await axios.put(
        `https://bookify-online-store.vercel.app/api/v1/users/updateOrderStatus/${orderId}`,
        { status: newStatus },
        { headers }
      );

      fetchOrders(); // refresh list

    } catch (error) {
      console.error(error);
    }
  };

  // Admin protection
  if (role !== "admin") {
    return (
      <div className="text-white p-10 text-center text-xl">
        Access Denied ❌
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-white p-10 text-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-gray-950 min-h-screen text-white p-8">

      <h2 className="text-3xl font-bold mb-8">
        All Orders
      </h2>

      <div className="overflow-x-auto bg-gray-900 rounded-lg shadow-lg">

        <table className="min-w-full text-left">

          <thead className="bg-gray-800 text-yellow-400">
            <tr>
              <th className="p-4">S.No</th>
              <th className="p-4">User</th>
              <th className="p-4">Book</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Mode</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr
                key={order._id}
                className="border-b border-gray-800 hover:bg-gray-800 transition"
              >
                <td className="p-4">{index + 1}</td>

                <td className="p-4">
                  {order.user?.username || "N/A"}
                </td>

                <td className="p-4">
                  {order.book?.title || "N/A"}
                </td>

                <td className="p-4">
                  ₹ {order.book?.price}
                </td>

                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order._id, e.target.value)
                    }
                    className="bg-gray-700 p-2 rounded outline-none"
                  >
                    <option value="Order Placed">Order Placed</option>
                    <option value="Out dor delivery">Out for delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="canceled">Canceled</option>
                  </select>
                </td>

                <td className="p-4 text-green-400">
                  COD
                </td>

                <td className="p-4">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
};