import { useEffect, useState } from "react";
import { Sidebar } from "../components/Profile/Sidebar";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { Loader } from "../components/Loader/Loader.jsx";

export const Profile = () => {
  // const isLoggedIn = useSelector();
  const [profile, setProfile] = useState(null);
  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.post("https://bookify-online-store.vercel.app/api/v1/users/getUser", {}, { headers })
      setProfile(response.data);
    }
    fetch();
  }, []);
  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      {!profile && <div className="w-full min-h-[100%] flex items-center justify-center"><Loader /></div>}
      {profile && (
        <>
          {/* Sidebar */}
            <Sidebar data={profile}/>

          {/* Content Area */}
          <div className="flex-1 p-8">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};