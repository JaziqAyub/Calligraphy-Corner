import React, { useContext, useState } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import logo from "../../assets/logo.png";
import { FaHome, FaInfo } from "react-icons/fa";
import { TbLogin2 } from "react-icons/tb";
import { MdCreate, MdDelete, MdOutlineLocalPhone } from "react-icons/md";
import { BiSolidPhoneCall } from "react-icons/bi";
import { RiLogoutBoxLine } from "react-icons/ri";
import { ContextJ } from "../../context/Store";
import { LuUserRound } from "react-icons/lu";
import { IoIosInformationCircleOutline } from "react-icons/io";
/***jaybee***/
import { FiShoppingBag, FiPackage, FiShoppingCart } from "react-icons/fi";
// import { DeleteUser } from "./DeleteUser";

const Navbar = () => {
  // const username = props.user;
  // const {username, loading} = useContext(ContextJ)
  /***jaybee***/
  const { username, user, cart, handleLogout } = useContext(ContextJ);
  const isAdmin = user && user.role === "admin";
  const cartCount = cart ? cart.reduce((sum, c) => sum + c.quantity, 0) : 0;

  const [showSideNav, setShowSideNav] = useState(false);

  function handleNav() {
    setShowSideNav(!showSideNav);
  }

  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="logowhole">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>
      <span>
        Calligraphy Corner <span>.</span>
      </span>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/usershop">Shop</Link>
        </li>
        <li>
          <Link to="/about">About us</Link>
        </li>
        <li>
          <Link to="/contact">Contact us</Link>
        </li>
      </ul>

      {/* small screen menuBar drop down  */}

      <div className="menubar " onClick={handleNav}>
        <GiHamburgerMenu />

        {showSideNav && (
          <ul className="">
          {  user && user.role === "admin" &&  <li>
              <Link to="/admin/profile">
                <LuUserRound /> Admin Profile
              </Link>
            </li>}
            {/***jaybee***/}
            {isAdmin && (
              <li>
                <Link to="/admin/orders">
                  <FiPackage /> Orders
                </Link>
              </li>
            )}
            <li>
              <Link to="/">
                <FaHome /> Home
              </Link>
            </li>
            {/***jaybee***/}
            <li>
              <Link to="/usershop">
                <FiShoppingBag /> Shop
              </Link>
            </li>
            {!username && (
              <>
                <li>
                  <Link to="/user/login">
                    <TbLogin2 /> Login
                  </Link>
                </li>
                <li>
                  <Link to="/user/register">
                    <MdCreate /> Register
                  </Link>
                </li>
              </>
            )}
            {username && !isAdmin && (
              <>
                <li>
                  <Link to="/user/secureprofile">
                    <LuUserRound /> My Account
                  </Link>
                </li>
                <li>
                  <Link to="/my/orders">
                    <FiPackage /> My Orders
                  </Link>
                </li>
                <li>
                  <Link to="/cart">
                    <FiShoppingCart /> Cart {cartCount > 0 && `(${cartCount})`}
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link to="/about">
                <IoIosInformationCircleOutline /> About
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <MdOutlineLocalPhone /> Contact
              </Link>
            </li>
            {/***jaybee***/}
            {username && (
              <li
                onClick={() => {
                  navigate(`/user/delete/${user._id}`);
                }}
              >
                <Link>
                  <MdDelete /> Delete Account
                </Link>
              </li>
            )}
            <li>
              {username ? (
                /***jaybee***/
                <Link to="/" onClick={handleLogout}>
                  <RiLogoutBoxLine /> Logout
                </Link>
              ) : (
                ""
              )}
            </li>
          </ul>
        )}
      </div>
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      <div className="login-container">
        {username ? (
          /***jaybee***/
          <>
            {!isAdmin && (
              <Link to="/cart" className="cart-link" aria-label="Cart">
                <FiShoppingCart />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
            )}
            <Link
              to={isAdmin ? "/admin/profile" : "/user/secureprofile"}
              className="welcome-link"
            >
              <LuUserRound className="welcome-icon" />
              <span className="welcome-text">{`Welcome ${username}`}</span>
            </Link>
          </>
        ) : (
          <button className="login-button">
            <Link to="/user/login">Login</Link>
          </button>
        )}
      </div>

      {/* Big Screen dropdown  */}

      <div onClick={handleNav} className="dropdown">
        <GiHamburgerMenu />
        {showSideNav && (
          <ul>
        {  user && user.role === "admin" &&  <li>
              <Link to="/admin/profile">
                <LuUserRound /> Admin Profile
              </Link>
            </li>}
            {/***jaybee***/}
            {isAdmin && (
              <li>
                <Link to="/admin/orders">
                  <FiPackage /> Orders
                </Link>
              </li>
            )}
            {!username && (
              <>
                <li>
                  <Link to="/user/login">
                    <TbLogin2 /> Login
                  </Link>
                </li>
                <li>
                  <Link to="/user/register">
                    <MdCreate /> Register
                  </Link>
                </li>
              </>
            )}
            {username && !isAdmin && (
              <>
                <li>
                  <Link to="/user/secureprofile">
                    <LuUserRound /> My Account
                  </Link>
                </li>
                <li>
                  <Link to="/my/orders">
                    <FiPackage /> My Orders
                  </Link>
                </li>
                <li>
                  <Link to="/cart">
                    <FiShoppingCart /> Cart {cartCount > 0 && `(${cartCount})`}
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link to="/about">
                <FaInfo /> About
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <BiSolidPhoneCall /> Contact
              </Link>
            </li>
            {/* another way of giving userid in param and etc as we used to do
            mainly in the dedicaed page, we can do those things here as well : */}
            {/***jaybee***/}
            {username && (
              <li
                onClick={() => {
                  navigate(`/user/delete/${user._id}`);
                }}
              >
                <Link>
                  <MdDelete /> Delete Account
                </Link>
              </li>
            )}
            <li>
              {username ? (
                /***jaybee***/
                <Link to="/" onClick={handleLogout}>
                  <RiLogoutBoxLine /> Logout
                </Link>
              ) : (
                ""
              )}
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Navbar;
