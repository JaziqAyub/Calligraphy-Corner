/***jaybee***/
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ContextJ } from "../context/Store";
//CUSTOM HOOK USED IN SECUREPROFILE.JSX
/***jaybee***/
// token is in an httpOnly cookie now (js can't read it), so we use the user that Store
// already fetched from /getUser. adminOnly = true for admin pages.
// returns true when the page can be shown
export const IsAuthorised = (adminOnly = false) => {
  const navigate = useNavigate();
  // const token = localStorage.getItem("token")
  // console.log("token" + token)

  // method by using post req and send token through axios
  // const url = "http://localhost:4011/user/isAuth"
  // const verifyToken = async (token) =>{
  //     const res = await axios.post(url, token)
  //     if (res.status === 200 && res.data.messsage === "Token verified"){
  //         navigate("/")
  //     } else {
  //         navigate("/user/login")
  //     }
  // }

  /***jaybee***/
  const { user, authChecked } = useContext(ContextJ);

  const loggedIn = !!(user && user._id);
  const allowed = loggedIn && (!adminOnly || user.role === "admin");

  useEffect(() => {
    if (!authChecked) return; // still checking
    if (!loggedIn) {
      navigate("/user/login");
    } else if (!allowed) {
      navigate("/");
    }
  }, [authChecked, loggedIn, allowed, navigate]);

  return authChecked && allowed;
};
export default IsAuthorised;
