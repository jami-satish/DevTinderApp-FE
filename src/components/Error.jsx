import { useLocation } from "react-router";

const Error = () => {
  const location = useLocation();

  const user = location.state;

  console.log(user, "ERRRRR DATA");

  return (
    <div className="mockup-phone">
      <div className="mockup-phone-camera"></div>
      <div className="mockup-phone-display text-white grid place-content-center bg-neutral-900">
        Its a Error !!!!
      </div>
    </div>
  );
};

export default Error;
