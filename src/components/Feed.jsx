import axios from "axios";
import UserCard from "./UserCard";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useNavigate } from "react-router";

const Feed = () => {
  const dispatch = useDispatch();
  const userFeed = useSelector((state) => state.feed);
  const navigate = useNavigate();
  const getUserFeed = async () => {
    if (userFeed) return;

    try {
      const res = await axios.get("http://localhost:7777/feed", {
        withCredentials: true,
      });

      dispatch(addFeed(res.data));
    } catch (err) {
      console.log(err);
      navigate("/error", {
        state: { test: "testing" },
      });
    }
  };

  useEffect(() => {
    getUserFeed();
  }, []);
  return (
    userFeed &&
    userFeed.length != 0 && <UserCard userFeed={userFeed[0]}></UserCard>
  );
};
export default Feed;
