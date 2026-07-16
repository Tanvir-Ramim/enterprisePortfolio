import { MdOutlineTimer } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { countdownLoginSession, logout } from "../../Redux/reduxSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const AdminHeader = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const remainingSeconds = useSelector(
    (state) => state.reduxSlice.loginSession
  );

  const formatTime = (seconds) => {
    const days = Math.floor(seconds / (60 * 60 * 24));
    const hours = Math.floor((seconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const remainingSeconds = seconds % 60;

    return { days, hours, minutes, seconds: remainingSeconds };
  };
  const [remainingTime, setRemainingTime] = useState(
    formatTime(remainingSeconds)
  );

  useEffect(() => {
    const intervalId = setInterval(() => {
      dispatch(countdownLoginSession());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [dispatch]);

  useEffect(() => {
    setRemainingTime(formatTime(remainingSeconds));
  }, [remainingSeconds]);

  return (
    <div className="absolute flex items-center gap-8 right-5 print:hidden">
      <div className="flex gap-x-3 items-center bg-">
        <MdOutlineTimer
          className="w-6 h-6"
          title="After finishing countdown user will be logged out"
        />
        {/* <div className="flex gap-x-1">
          <p className="text-sm font-semibold">{remainingTime.days}</p>
          <p className="text-xs text-gray-500">d</p>
        </div> */}
        {/* <div className="flex gap-x-1">
          <p className="text-sm font-semibold">{remainingTime.hours}</p>
          <p className="text-xs text-gray-500">h</p>
        </div> */}
        <div className="flex gap-x-1 px-2 py-1 bg-gray-200 rounded-md  shadow-inner shadow-gray-800">
          <p className="text-xl font-semibold">{remainingTime.minutes}</p>
          <p className="text-xs text-gray-500 font-semibold">m</p>
        </div>
        <div className="flex gap-x-1 px-2 py-1 bg-gray-200 rounded-md  shadow-inner shadow-gray-800">
          <p className="text-xl font-semibold">{remainingTime.seconds}</p>
          <p className="text-xs text-gray-500 font-semibold">s</p>
        </div>
      </div>
      <div className="flex items-center gap-x-2">
        <p
          onClick={() => {
            dispatch(logout());
            navigate("/login");
          }}
          className="text-lg font-semibold cursor-pointer"
        >
          Logout
        </p>
      </div>
    </div>
  );
};

export default AdminHeader;
