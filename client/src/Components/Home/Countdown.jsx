import { useState, useEffect } from "react";
import PropTypes from "prop-types";

const Countdown = ({ expireDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date(expireDate);
      const now = new Date();
      const difference = deadline - now;

      if (difference <= 0) {
        // Handle expired case (set all timeLeft to 0)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    const intervalId = setInterval(calculateTimeLeft, 1000); // Update every second

    // Cleanup function to stop the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [expireDate]); // Recalculate timeLeft when expireDate changes

  const renderTimeLeft = () => {
    const { days, hours, minutes, seconds } = timeLeft;

    if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
      return <p className="text-white font-semibold text-xl">Offer Expired!</p>;
    }

    const daysString = days > 0 ? `${days}` : "";
    const hoursString = hours.toString().padStart(2, "0");
    const minutesString = minutes.toString().padStart(2, "0");
    const secondsString = seconds.toString().padStart(2, "0");

    return (
      <>
        <div className="flex gap-2 timer">
          <div className="flex flex-col items-center justify-center w-12 px-2 py-1 bg-white rounded-lg">
            <span className="md:text-lg text-sm font-bold text-primary">
              {daysString}
            </span>
            <span className="text-xs text-gray-500">Days</span>
          </div>
          <div className="flex flex-col items-center justify-center w-12 px-2 py-1 bg-white rounded-lg">
            <span className="md:text-lg text-sm font-bold text-primary">
              {hoursString}
            </span>
            <span className="text-xs text-gray-500">Hr</span>
          </div>
          <div className="flex flex-col items-center justify-center w-12 px-2 py-1 bg-white rounded-lg">
            <span className="md:text-lg text-sm font-bold text-primary">
              {minutesString}
            </span>
            <span className="text-xs text-gray-500">Min</span>
          </div>
          <div className="flex flex-col items-center justify-center w-12 px-2 py-1 bg-white rounded-lg">
            <span className="md:text-lg text-sm font-bold text-primary">
              {secondsString}
            </span>
            <span className="text-xs text-gray-500">Sec</span>
          </div>
        </div>
      </>
    );
  };

  return <div>{renderTimeLeft()}</div>;
};

Countdown.propTypes = {
  expireDate: PropTypes.string,
};

export default Countdown;
