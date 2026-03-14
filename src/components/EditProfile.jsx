import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [photoURL, setPhotoURL] = useState(user.photoURL);
  const [skills, setSkills] = useState(user.skills);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);

  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user);

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        "http://localhost:7777/profile/edit",
        {
          fullName,
          age,
          gender,
          photoURL,
          skills,
        },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));
      setToast(true);
      setTimeout(() => {
        setToast(false);
      }, 3000);
    } catch (err) {
      console.log(err);
      setError(err.response.data);
    }
  };

  return (
    <>
      <div className="flex">
        <div className="card bg-base-100 image-full w-96 shadow-sm mt-10 mb-0 ml-auto mr-auto">
          <figure>
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Login</h2>
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-yellow-600 text-lg">
                  Full Name
                </legend>
                <input
                  type="text"
                  className="input text-blue-600"
                  placeholder="Type here"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-yellow-600 text-lg">
                  Age
                </legend>
                <input
                  type="text"
                  className="input text-blue-600"
                  placeholder="Type here"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-yellow-600 text-lg">
                  Gender
                </legend>
                <button
                  className="btn text-blue-600"
                  popoverTarget="popover-1"
                  style={
                    { anchorName: "--anchor-1" } /* as React.CSSProperties */
                  }
                >
                  Gender
                </button>

                <ul
                  className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm text-blue-600"
                  popover="auto"
                  id="popover-1"
                  style={
                    {
                      positionAnchor: "--anchor-1",
                    } /* as React.CSSProperties */
                  }
                >
                  <li>
                    <button
                      onClick={(event) => {
                        setGender(event.target.textContent);
                      }}
                    >
                      Male
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={(event) => {
                        setGender(event.target.textContent);
                      }}
                    >
                      Female
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={(event) => {
                        setGender(event.target.textContent);
                      }}
                    >
                      Others
                    </button>
                  </li>
                </ul>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-yellow-600 text-lg">
                  PhotoURL
                </legend>
                <input
                  type="text"
                  className="input text-blue-600"
                  placeholder="Type here"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-yellow-600 text-lg">
                  Skills
                </legend>
                <input
                  type="text"
                  className="input text-blue-600"
                  placeholder="Type here"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </fieldset>
            </div>
            <div className="card-actions justify-end">
              <button className="btn btn-primary" onClick={saveProfile}>
                Save Profile
              </button>
            </div>
            <p>{error}</p>
          </div>
        </div>
        {user && (
          <UserCard
            userFeed={{ fullName, gender, age, photoURL, skills }}
          ></UserCard>
        )}

        {toast && (
          <div className="toast toast-top toast-center">
            <div className="alert alert-success">
              <span>Profile saved successfully.</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default EditProfile;
