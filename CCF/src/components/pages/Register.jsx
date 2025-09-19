import React, { useContext, useState } from "react";
import "./Register.css";
// import axios from "axios";
import { ToastContainer } from "react-toastify";
import { ContextJ } from "../../context/Store";
// import { useNavigate } from "react-router-dom";
/***jaybee***/
import { Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const {handleRegister} = useContext(ContextJ)

  const formData = {
    username,
    email,
    password,
  };
  // const url = "http://localhost:4011/user/register";
  // const navigate = useNavigate();
  // const handleRegister = async (e) => {
  //   e.preventDefault();
  //   // above line cause to prevent button default nehaviour whihc is submititing the form
  //   try {
  //     const response = await axios.post(url, formData);
  //     if (response.data.message === "User created succesfully!") {
  //       toast.success(response.data.message);
  //       setTimeout(() => {
  //         navigate("/user/login");
  //       }, 3000);
  //     } else {
  //       toast.error(response.data.message);
  //     }
  //   } catch (error) {
  //     if (error.response.status === 400) {
  //       toast.error(error.response.data.message);
  //     } else {  
  //     toast.error("Server error");

  //     }

  //     console.error(error);
  //   }
  // };

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="register">
        <form>
          {/***jaybee***/}
          <div className="auth-heading">
            <h2>Create account</h2>
            <p>Order calligraphy and track your orders</p>
          </div>
          <input
            placeholder="Enter Username"
            type="text"
            value={username}
            /***jaybee***/
            required
            autoComplete="name"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
          <input
            placeholder="Enter Email"
            type="email"
            value={email}
            /***jaybee***/
            required
            autoComplete="email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            placeholder="Enter Password"
            type="password"
            value={password}
            /***jaybee***/
            required
            minLength={6}
            autoComplete="new-password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          {/***jaybee***/}
          <small className="auth-hint">At least 6 characters</small>

          {/***jaybee***/}
          <button onClick={(e)=>{handleRegister(e,formData)}}>Create Account</button>
          <div className="auth-switch">
            Already have an account? <Link to="/user/login">Login</Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;
