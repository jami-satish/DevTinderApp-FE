import { use, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";

const Login = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState();

  const [isLogin, setLogin] = useState(true);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const user = await axios.post(
        "http://localhost:7777/login",
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      dispatch(addUser(user.data));
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignUp = async () => {
    const res = await axios.post(
      "http://localhost:7777/signup",
      { fullName, age, email, password },
      { withCredentials: true }
    );
    dispatch(addUser(res.data.data));
    navigate("/profile");
  };

  return (
    <>
      <div className="card bg-base-100 image-full w-96 shadow-sm mt-0 mb-0 ml-auto mr-auto">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">Login</h2>
          <div>
            {!isLogin && (
              <>
                <fieldset className="fieldset text-yellow-600">
                  <legend className="fieldset-legend">Full Name</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Type here"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </fieldset>
                <fieldset className="fieldset text-yellow-600">
                  <legend className="fieldset-legend">Age</legend>
                  <input
                    type="text"
                    className="input"
                    placeholder="Type here"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </fieldset>
              </>
            )}
            <fieldset className="fieldset text-yellow-600">
              <legend className="fieldset-legend">Email</legend>
              <input
                type="text"
                className="input"
                placeholder="Type here"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="label">Enter your email</p>
            </fieldset>
            <fieldset className="fieldset text-yellow-600">
              <legend className="fieldset-legend">Password</legend>
              <input
                type="text"
                className="input"
                placeholder="Type here"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="label">Password</p>
            </fieldset>
          </div>
          <div className="card-actions justify-end">
            <>
              <button
                className="btn btn-primary"
                onClick={isLogin ? handleLogin : handleSignUp}
              >
                {isLogin ? "Login" : "Signup"}
              </button>
              <div
                onClick={() => setLogin((value) => !value)}
                className="cursor-pointer"
              >
                {isLogin
                  ? " Is new user? Signup here !!!"
                  : "Existing User? Login Here"}
              </div>
            </>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
