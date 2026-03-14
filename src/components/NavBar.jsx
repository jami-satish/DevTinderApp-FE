import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/userSlice";
import { useNavigate, Link } from "react-router";
import { removeFeed } from "../utils/feedSlice";

const Navbar = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await axios.post(
      "http://localhost:7777/logout",
      {},
      { withCredentials: true }
    );

    dispatch(removeUser());
    dispatch(removeFeed());
    navigate("/login");
  };
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm" data-theme="cupcake">
        <div className="flex-1">
          <Link className="btn btn-ghost text-xl" to="/">
            🧑🏻‍💻 DevTinder
          </Link>
        </div>
        {user && (
          <div className="flex gap-2">
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={user.photoURL}
                  />
                </div>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <Link className="justify-between" to="/profile">
                    Profile
                    <span className="badge">New</span>
                  </Link>
                </li>
                <li>
                  <Link className="justify-between" to="/connections">
                    Connections
                  </Link>
                </li>
                <li>
                  <Link className="justify-between" to="/requests">
                    Requests
                  </Link>
                </li>
                <li>
                  <button onClick={() => handleLogout()}>Logout</button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
