import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar.jsx";
import { Footer } from "./components/Footer/Footer.jsx";
import { Home } from "./pages/Home.jsx";
import { Login } from "./pages/Login.jsx";
import { Signup } from "./pages/Signup.jsx";
import { AllBooks } from "./pages/AllBooks.jsx";
import { Cart } from "./pages/Cart.jsx";
import { Profile } from "./pages/Profile.jsx";
import { ViewBookDetails } from "./components/ViewBookDetails/ViewBookDetails.jsx";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "./store/auth.js";
import { useEffect } from "react";
import { Favourites } from "./components/Profile/Favourites.jsx";
import { UserOrderHistory } from "./components/Profile/UserOrderHistory.jsx";
import { Setting } from "./components/Profile/Setting.jsx";
import { AdminOrders } from "./components/Profile/AdminOrders.jsx";
import { AddBook } from "./components/Profile/AddBook.jsx";
import { UpdateBook } from "./pages/UpdateBook.jsx";

function App() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    if(
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, []);
  return (
    <>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/allBooks" element={<AllBooks />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} >
          <Route index element={<Favourites />} />
          <Route path="orders" element={<UserOrderHistory />} />
          <Route path="settings" element={<Setting />} />
        </Route>
        <Route path="/admin" element={<Profile />} >
          <Route index element={<AdminOrders />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="update-book/:id" element={<UpdateBook />} />
        </Route>
        <Route path="/viewBookDetails/:id" element={<ViewBookDetails />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;