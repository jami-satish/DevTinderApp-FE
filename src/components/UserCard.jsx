import axios from "axios";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ userFeed }) => {
  const { _id, fullName, age, gender, photoURL, skills } = userFeed;
  const dispatch = useDispatch();

  const handleRequests = async (status, requestId) => {
    await axios.post(
      `http://localhost:7777/request/send/${status}/${requestId}`,
      {},
      { withCredentials: true }
    );
    dispatch(removeUserFromFeed(requestId));
  };

  return (
    <div
      className="card w-96 shadow-sm flex mt-8 mb-0 ml-auto mr-auto"
      data-theme="cupcake"
    >
      <figure>
        <img src={photoURL} alt="photo" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{fullName}</h2>
        <h2 className="card-title">{age}</h2>
        <h2 className="card-title">{gender}</h2>
        <h2 className="card-title">{skills}</h2>

        <div className="card-actions justify-end">
          <button
            className="btn btn-secondary"
            onClick={() => {
              handleRequests("ignored", _id);
            }}
          >
            Ignored
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              handleRequests("interested", _id);
            }}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
