import React, { useContext, useState } from "react";
import "./ForgotPass.css";
// import axios from "axios";
import {  ToastContainer } from "react-toastify";
import { ContextJ } from "../../context/Store";
/***jaybee***/
import { Link } from "react-router-dom";

const ForgotPass = () => {
  const [email, setEmail] = useState("");

  // const url = "http://localhost:4011/user/forgotPass";
  const formData = {
    email,
  };


  const {handleForgotPass} = useContext(ContextJ)
  // const handleForgotPass = async (e) => {
  //   try {
  //     e.preventDefault();

  //     const res = await axios.post(url, formData);
  //     toast.success(res.data.message);
  //     console.log(res);
  //   } catch (error) {
  //     console.error(error);
  //     toast.error(error.response.data.message);
  //   }
  // };

  return (
    <>
    <ToastContainer position="top-center" />
    <div className="forgotpasscontainer">

      <form>
        {/***jaybee***/}
        <div className="auth-heading">
          <h2>Forgot password?</h2>
          <p>Enter your email and we'll send you a link to reset it</p>
        </div>
        <div className="input-container">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            /***jaybee***/
            required
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>

        <div className="forgotbtn">
          <button onClick={(e)=>{handleForgotPass(e, formData)}}>Send Reset Link</button>
        </div>
        {/***jaybee***/}
        <div className="auth-switch">
          <Link to="/user/login">Back to login</Link>
        </div>
      </form>
    </div>
    </>
  );
};

export default ForgotPass;
