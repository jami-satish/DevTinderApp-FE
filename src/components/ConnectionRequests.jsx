import axios from "axios";
import { addRequests, removeRequests } from "../utils/requestsSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const ConnectionRequests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((state) => state.requests);
  const getConnectionRequest = async () => {
    if (requests) return;
    const res = await axios.get(
      "http://localhost:7777/user/requests/received",
      {
        withCredentials: true,
      }
    );
    dispatch(addRequests(res.data.data));
  };

  const handleRequests = async (status, requestId) => {
    await axios.post(
      `http://localhost:7777/request/review/${status}/${requestId}`,
      {},
      { withCredentials: true }
    );
    dispatch(removeRequests(requestId));
  };

  useEffect(() => {
    getConnectionRequest();
  }, []);
  return (
    <>
      {requests &&
        requests.length != 0 &&
        requests.map((request) => {
          return (
            <div
              className="card w-96 shadow-sm flex mt-8 mb-0 ml-auto mr-auto"
              data-theme="coffee"
            >
              <figure>
                <img src={request.fromUserId.photoURL} alt="photo" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{request.fromUserId.fullName}</h2>
                <h2 className="card-title">{request.fromUserId.age}</h2>
                <h2 className="card-title">{request.fromUserId.gender}</h2>
                <h2 className="card-title">{request.fromUserId.skills}</h2>

                <div className="card-actions justify-end">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleRequests("rejected", request._id)}
                  >
                    Rejected
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleRequests("accepted", request._id)}
                  >
                    Accepted
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      {requests && requests.length === 0 && <>No Requests Found !!!</>}
    </>
  );
};

export default ConnectionRequests;
