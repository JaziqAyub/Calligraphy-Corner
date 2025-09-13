import React from "react";
import "./Footer.css";
import insta from "../../assets/Insta.jpeg"
/***jaybee***/
import { Link } from "react-router-dom";

const instaLink = "https://www.instagram.com/_calligraphy.corner_";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footerHeading">
        <h1>Calligraphy Corner.</h1>
      </div>
      <div className="footerGrid">
        <div className="gridPara">
          <p>
          Where words become art, every stroke tells a story, and creativity finds its voice in timeless elegance. Let us add a touch of elegance to your special moments.
          </p>

          <div>
          <img src={insta} alt="igLogo"onClick={()=>{ window.open("https://www.instagram.com/_calligraphy.corner_", "_blank"); }} style={{"cursor" : "pointer"}}/>
          </div>
        
        </div>
        {/***jaybee***/}
        {/* footer items are real links now (blog, jobs, live chat etc. pages dont exist) */}
        <div className="gridCol1">
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/usershop">Shop</Link></li>
            <li><a href={instaLink} target="_blank" rel="noreferrer">Custom Orders</a></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className="gridCol2">
          <ul>
            <li><Link to="/contact">Support</Link></li>
            <li><Link to="/my/orders">Track Order</Link></li>
            <li><a href={instaLink} target="_blank" rel="noreferrer">Chat on Instagram</a></li>
          </ul>
        </div>
        <div className="gridCol3">
          <ul>
            <li><Link to="/user/secureprofile">My Account</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/user/register">Register</Link></li>
          </ul>
        </div>
        <div className="gridCol4">
          <ul>
            <li><Link to="/usershop?category=Big Canvas">Big Canvases</Link></li>
            <li><Link to="/usershop?category=Small Canvas">Small Canvases</Link></li>
            <li><Link to="/usershop?category=Bookmarks %26 Calendars">Birthday Calendars</Link></li>
          </ul>

        </div>

      </div>
      <hr style={{"marginTop":"50px", "width":"82%", "marginLeft":"145px"}}/>
      <div className="footerOutro">
      
        <div className="outroHeading">

          {/***jaybee***/}
          Copyright © {new Date().getFullYear()} - All rights reserved.
        </div>
        <div className="outroTerms">
          {/***jaybee***/}
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
