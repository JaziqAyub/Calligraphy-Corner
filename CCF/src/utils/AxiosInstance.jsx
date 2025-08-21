import axios from "axios";
/***jaybee***/
// local: backend on 4011, production: REACT_APP_API_URL=/api (vercel.json sends /api/* to the backend, so the cookie stays on our domain)
const baseURL = process.env.REACT_APP_API_URL || "http://localhost:4011";

const api = axios.create({
  baseURL: baseURL,
  withCredentials: true, //withcookies
});

export default api;
