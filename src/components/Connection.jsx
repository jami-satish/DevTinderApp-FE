import axios from "axios";
import { useEffect, useState } from "react";

const Connections = () => {
  const [connectionsAvailable, setConnectionsAvailable] = useState([]);
  const getConnections = async () => {
    const connections = await axios.get(
      "http://localhost:7777/user/connections",
      {
        withCredentials: true,
      }
    );
    setConnectionsAvailable(connections.data);
    console.log(connections.data);
  };

  useEffect(() => {
    getConnections();
  }, []);
  return (
    <>
      {connectionsAvailable && connectionsAvailable.length != 0 && (
        <div className="text-2xl mt-10 mb-0 ml-auto mr-auto w-[50%]">
          Connections
          {connectionsAvailable?.data.map((connection) => {
            return (
              <div className="border mb-8 rounded p-8 flex">
                <img
                  src={connection.photoURL}
                  alt="Company Logo"
                  className="w-20 h-20"
                />
                <div className="ml-8">
                  <div>Full Name: {connection.fullName}</div>
                  <div>Age: {connection.age}</div>
                  <div>Gender: {connection.gender}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default Connections;
