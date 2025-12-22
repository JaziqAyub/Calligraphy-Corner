import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/sharedComponent/Navbar";
import Home from "./components/pages/Home";
import Footer from "./components/sharedComponent/Footer";
import "./global.css";
/***jaybee***/
import { Route, Routes, useLocation } from "react-router-dom";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Register from "./components/pages/Register";
import Login from "./components/pages/Login";
import ForgotPass from "./components/pages/ForgotPass";
import ResetPass from "./components/pages/ResetPass";
import NoPageFound from "./components/pages/NoPageFound";
import { DeleteUser } from "./components/pages/DeleteUser";
import { SecureProfile } from "./components/pages/SecureProfile";
import { ContextJ } from "./context/Store";
import UserProfile from "./components/pages/AdminProfile";
import Shop from "./components/pages/Shop";
import UploadItemPic from "./components/molecules/UploadItemPic";
import OrderPayment from "./components/pages/OrderPayment";
import PaymentMethod from "./components/pages/PaymentMethod";
import UserShop from "./components/pages/UserShop";
import Description from "./components/pages/Description";
import LandingPage from "./components/pages/LandingPage";
/***jaybee***/
import Cart from "./components/pages/Cart";
import MyOrders from "./components/pages/MyOrders";
import AdminOrders from "./components/pages/AdminOrders";
import Privacy from "./components/pages/Privacy";
import Terms from "./components/pages/Terms";

const App = () => {
  const message =
    "Welcome to Calligraphy Corner! Dive into our exquisite collection of handcrafted calligraphy, thoughtfully designed to bring joy and inspiration to you.";
  const happy = "Let the beauty of words inspire your space.";

  /***jaybee***/
  const { fetchData, loading, fetchItem, fetchCart, user } = useContext(ContextJ);
  const userId = user && user._id;
  const location = useLocation();

  // Fetch initial data as before
  useEffect(() => {
    fetchData();
    fetchItem();
  }, [loading, fetchData, fetchItem]);

  /***jaybee***/
  useEffect(() => {
    if (userId) fetchCart();
  }, [userId, fetchCart]);

  // new page should open from the top, not where the last page was scrolled
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Initially set showLanding to false.
  const [showLanding, setShowLanding] = useState(false);

  // On mount, check localStorage to see if landing page was already shown.
  useEffect(() => {
    const landingAlreadyShown = localStorage.getItem("landingShown");
    /***jaybee***/
    // only on the home page, links like reset password / product pages should open directly
    if (!landingAlreadyShown && window.location.pathname === "/") {
      setShowLanding(true);
    }
  }, []);

  // When the landing page is closed, set the flag in localStorage.
  const handleCloseLanding = () => {
    localStorage.setItem("landingShown", "true");
    setShowLanding(false);
  };

  return (
    <>
      {showLanding ? (
        <LandingPage onClose={handleCloseLanding} />
      ) : (
        <>
          <Navbar />
          <div className="main">
            <Routes>
              <Route path="*" element={<NoPageFound />} />
              <Route path="/" element={<Home message={message} happy={happy} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/user/register" element={<Register />} />
              <Route path="/user/login" element={<Login />} />
              <Route path="/user/forgotpass" element={<ForgotPass />} />
              <Route path="/user/resetPass/:userId" element={<ResetPass />} />
              <Route path="/user/delete/:userId" element={<DeleteUser />} />
              <Route path="/user/secureprofile" element={<SecureProfile />} />
              <Route path="/admin/profile" element={<UserProfile />} />
              <Route path="/adminshop" element={<Shop />} />
              <Route path="/usershop" element={<UserShop />} />
              <Route path="/admin/upload" element={<UploadItemPic />} />
              <Route path="/item/description/:id" element={<Description />} />
              <Route path="/order/payment/:id" element={<OrderPayment />} />
              <Route path="/payment/:orderId" element={<PaymentMethod />} />
              {/***jaybee***/}
              <Route path="/cart" element={<Cart />} />
              <Route path="/my/orders" element={<MyOrders />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </div>
          <Footer />
        </>
      )}
    </>
  );
};

export default App;
