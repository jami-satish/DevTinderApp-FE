import { Outlet, useNavigate } from "react-router";
import Navbar from "./NavBar";
import Example from "./Example";
import CartProvider from "../contexts/cartContext";
import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user);
  const navigate = useNavigate();
  const fetchUser = async () => {
    try {
      if (userData) return;
      const res = await axios.get("http://localhost:7777/profile/view", {
        withCredentials: true,
      });

      dispatch(addUser(res.data));
    } catch (err) {
      if (err.status === 401) {
        navigate("/login");
      }
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <>
      <Navbar />
      <Outlet></Outlet>
    </>
  );
};

export default Body;
