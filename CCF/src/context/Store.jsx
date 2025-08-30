import { createContext, useCallback, useState } from "react";
import api from "../utils/AxiosInstance";
import App from "../App";
// import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import axios from "axios";

export const ContextJ = createContext();

const Store = () => {
  // const baseUrl = "http://localhost:4011";
  const navigate = useNavigate();
  // const userId = localStorage.getItem("userId")
  const [store, setStore] = useState({
    loading: false,
    username: "",
    user: {}, //to get whole user
    item: [],
    /***jaybee***/
    authChecked: false, // true once we know if someone is logged in or not
    itemsLoaded: false,
    currentItem: {}, // single item for edit form (item stays the list)
    cart: [],
  });

  /***jaybee***/
  // backend sends the reason in message, fallback when server is down
  const errorMessage = (error, fallback = "Server error") =>
    (error.response && error.response.data && error.response.data.message) ||
    fallback;

  // getUser of  backend
  const fetchData = useCallback(async () => {
    // if (!userId) return;
    try {
      const response = await api.get("/getUser");
      setStore((prev) => ({
        ...prev,
        username: response.data.payload.username,
        user: response.data.payload,
        /***jaybee***/
        authChecked: true,
      }));
    } catch (error) {
      /***jaybee***/
      // not logged in (or cookie expired)
      setStore((prev) => ({
        ...prev,
        username: "",
        user: {},
        cart: [],
        authChecked: true,
      }));
    }
  }, []);


//getAllItems
  const fetchItem = useCallback(async () => {
    // if (!userId) return;
    try {
      const response = await api.get("/items/all");
      setStore((prev) => ({
        ...prev,
        item: response.data.payload,
        /***jaybee***/
        itemsLoaded: true,
      }));
    } catch (error) {
      console.log(error);
      /***jaybee***/
      setStore((prev) => ({ ...prev, itemsLoaded: true }));
    }
  }, []);

  /***jaybee***/
  //cart
  const fetchCart = useCallback(async () => {
    try {
      const res = await api.get("/cart");
      setStore((prev) => ({ ...prev, cart: res.data.payload.items || [] }));
    } catch (error) {
      setStore((prev) => ({ ...prev, cart: [] }));
    }
  }, []);








  //login
  const handleLogin = async (e, formData) => {
    e.preventDefault();
    // above line cause to prevent button default nehaviour whihc is submititing the form
    try {
      setStore((prev) => ({ ...prev, loading: true }));
      const response = await api.post(`/user/login`, formData); //for cookies
      if (response.data.message === "Logged in successfully!") {
        // localStorage.setItem("token", response.data.token);
        // localStorage.setItem("userId", response.data.userId);
        toast.success(response.data.message);
        /***jaybee***/
        // load the user right away so navbar/cart update, admin goes to dashboard
        await fetchData();
        fetchCart();
        navigate(
          response.data.user.role === "admin"
            ? "/admin/profile"
            : "/user/secureprofile"
        );
      } else if (response.data.message === "All credentials Required!") {
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      /***jaybee***/
      toast.error(errorMessage(error));
    } finally {
      setStore((prev) => ({ ...prev, loading: false }));
    }
  };

  //register
  const handleRegister = async (e, formData) => {
    e.preventDefault();
    // above line cause to prevent button default nehaviour whihc is submititing the form
    try {
      const response = await api.post(`/user/register`, formData);
      if (response.data.message === "User created succesfully!") {
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/user/login");
        }, 3000);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      /***jaybee***/
      toast.error(errorMessage(error));
    }
  };

  //reset
  /***jaybee***/
  // token comes from the mail link (?token=)
  const handleChangePass = async (e, userId, formData, token) => {
    e.preventDefault();
    const url = `/user/password/reset/${userId}`;
    try {
      /***jaybee***/
      const res = await api.put(url, { ...formData, token });
      toast.success(res.data.message);
      navigate("/user/login");
    } catch (error) {
      /***jaybee***/
      toast.error(errorMessage(error));
    }
  };

  //forgot
  const handleForgotPass = async (e, formData) => {
    e.preventDefault();
    try {
      const res = await api.post(`/user/forgotPass`, formData);
      toast.success(res.data.message);
    } catch (error) {
      /***jaybee***/
      toast.error(errorMessage(error));
    }
  };

  //deleteUser
  const handleDeleteUser = async (e, password, userId) => {
    e.preventDefault();
    try {
      const res = await api.post(`/user/delete`, { password: password });
      localStorage.clear();
      toast.success(res.data.message);
      /***jaybee***/
      setStore((prev) => ({ ...prev, username: "", user: {}, cart: [] }));
      navigate("/");
    } catch (error) {
      /***jaybee***/
      toast.error(errorMessage(error));
    }
  };

  /***jaybee***/
  //logout - cookie is httpOnly so backend has to clear it
  const handleLogout = async () => {
    try {
      await api.post("/user/logout");
    } catch (error) {
      console.log(error);
    }
    setStore((prev) => ({ ...prev, username: "", user: {}, cart: [] }));
    toast.success("Logged out");
    navigate("/");
  };

  //change password from account page
  const changePassword = async (formData) => {
    try {
      const res = await api.post("/user/changePassword", formData);
      toast.success(res.data.message);
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    }
  };

  //item
  const createItems = async (formData) => {
    try {
      setStore((prev) => ({ ...prev, loading: true }));
      const res = await api.post("/admin/createItem", formData);
      if (res.status === 200) {
        // toast.success("Item Created Succesfully");
        sessionStorage.setItem("itemId", res.data.payload._id);
        return true;
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error));
      return false;
      // if (error.status === 400) {
      //   toast.error("All credentials required");
      // } else {
      //   toast.error("Server Error");
      //      }
    } finally {
      setStore((prev) => ({ ...prev, loading: false }));
    }
  };

  //item
  const UploadItemPicture = async (formData, itemId) => {
    try {
      setStore((prev) => ({ ...prev, loading: true }));
      const res = await api.post(
        `/admin/upload/Itempicture?itemId=${itemId}`,
        formData
      );
      if (res.status === 200) {
        // toast.success("Upload success");
        /***jaybee***/
        fetchItem();
        fetchData();
        return true;
      }
      toast.error("Submit failed");
      // navigate("/shop");
    } catch (error) {
      console.error(error);
      /***jaybee***/
      toast.error(errorMessage(error, "Upload failed"));
      return false;
    } finally {
      setStore((prev) => ({ ...prev, loading: false }));
    }
  };

  //item
  const deleteItemById = async (itemId) => {
    try {
      setStore((prev) => ({ ...prev, loading: true }));
      const res = await api.delete(`/item/delete/${itemId}`);
      if (res) {
        toast.success("Item deleted successfuly!");
        /***jaybee***/
        fetchItem();
        fetchData();
      } else {
        toast.error("Some error!");
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error));
    } finally {
      setStore((prev) => ({ ...prev, loading: false }));
    }
  };

  //item
  const editItemById = async (itemId, formData) => {
    try {
      setStore((prev) => ({ ...prev, loading: true }));

      const res = await api.put(`/item/edit?itemId=${itemId}`, formData);
      if (res.status === 200) {
        toast.success(res.data.message);
        /***jaybee***/
        fetchItem();
        fetchData();
        return true;
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error));
      return false;
    } finally {
      setStore((prev) => ({ ...prev, loading: false }));
    }
  };

  //item
  const getItemById = useCallback(async (itemId) => {
    try {
      const res = await api.get(`/items/item?itemId=${itemId}`);
      if (res.status === 200) {
        /***jaybee***/
        // currentItem, not item - item is the list of all items (shop uses it)
        setStore((prev) => ({ ...prev, currentItem: res.data.payload }));
        return res.data.payload;
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error));
    }
  }, []);

  //order
  const createOrder = async (itemId, formData) => {
    try {
      const res = await api.post(
        `/customer/create/order?itemId=${itemId}`,
        formData
      );
      if (res) {
        // toast.success("Order Created Successfuly, please initiate the payment");
        /***jaybee***/
        toast.success("Order placed successfully!");
        const orderId = res.data.payload._id;
        navigate(`/payment/${orderId}`);
      } else {
        toast.error("Order creation failed!!!");
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error, "Order server error!"));
    }
  };

  /***jaybee***/
  // cart checkout -> one order with all cart items
  const checkoutCart = async (formData) => {
    try {
      const res = await api.post("/customer/checkout", formData);
      toast.success("Order placed successfully!");
      setStore((prev) => ({ ...prev, cart: [] }));
      navigate(`/payment/${res.data.payload._id}`);
    } catch (error) {
      toast.error(errorMessage(error, "Order server error!"));
    }
  };

  const getOrderById = useCallback(async (orderId) => {
    try {
      const res = await api.get(`/customer/fetch/order?orderId=${orderId}`);
      return res.data.payload;
    } catch (error) {
      toast.error(errorMessage(error));
      return null;
    }
  }, []);

  const fetchMyOrders = useCallback(async () => {
    try {
      const res = await api.get("/customer/my/orders");
      return res.data.payload;
    } catch (error) {
      toast.error(errorMessage(error));
      return [];
    }
  }, []);

  //admin
  const fetchAllOrders = useCallback(async () => {
    try {
      const res = await api.get("/customer/fetchAll/orders");
      return res.data.payload;
    } catch (error) {
      toast.error(errorMessage(error));
      return [];
    }
  }, []);

  const updateOrderStatus = async (orderId, orderStatus) => {
    try {
      const res = await api.put(`/admin/order/status?orderId=${orderId}`, {
        orderStatus,
      });
      toast.success(res.data.message);
      return res.data.payload;
    } catch (error) {
      toast.error(errorMessage(error));
      return null;
    }
  };

  //cart
  const addToCart = async (itemId, quantity = 1) => {
    if (!store.user._id) {
      toast.info("Please login to add items to your cart");
      navigate("/user/login");
      return false;
    }
    try {
      await api.post("/add-to-cart", { itemId, quantity });
      toast.success("Added to cart");
      fetchCart();
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      await api.put("/cart/update", { itemId, quantity });
      fetchCart();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await api.delete(`/cart/remove/${itemId}`);
      fetchCart();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  //contact form
  const sendContact = async (formData) => {
    try {
      const res = await api.post("/contact", formData);
      toast.success(res.data.message);
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    }
  };

  //cancelOrder
  const cancelOrder = async (orderId) => {
    try {
      const res = await api.put(`/customer/cancel/order?orderId=${orderId}`);

      if (res.status === 200) {
        toast.success(res.data.message || "Order Cancelled ");
        /***jaybee***/
        return true;
      } else {
        toast.error("Order cancellation failed");
      }
    } catch (error) {
      console.log(error);
      /***jaybee***/
      toast.error(errorMessage(error, "Order cancellation server erro"));
    }
    /***jaybee***/
    return false;
  };
  return (
    <ContextJ.Provider
      value={{
        ...store,
        handleLogin,
        fetchData,
        handleRegister,
        handleChangePass,
        handleForgotPass,
        handleDeleteUser,
        createItems,
        UploadItemPicture,
        deleteItemById,
        editItemById,
        getItemById,
        createOrder,
        cancelOrder,
        fetchItem,
        /***jaybee***/
        handleLogout,
        changePassword,
        fetchCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        checkoutCart,
        getOrderById,
        fetchMyOrders,
        fetchAllOrders,
        updateOrderStatus,
        sendContact,
      }}
    >
      <App />
    </ContextJ.Provider>
  );
};

export default Store;