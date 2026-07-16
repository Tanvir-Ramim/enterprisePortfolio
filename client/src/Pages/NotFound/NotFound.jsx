import { Link, useNavigate } from "react-router-dom";
import gif from "../../assets/gif/not-found.gif";
import useTitle from "../../Hooks/useTitle";
import { useEffect } from "react";

const NotFound = () => {
  const navigate = useNavigate();
  useTitle("Not Found");

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigate("/");
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);
  return (
    <div className="container flex flex-col items-center justify-center mx-auto mt-5 bg-white rounded-md shadow-lg">
      <div className="p-5">
        <div>
          <img
            src={gif}
            alt="not found gif"
            className="lg:h-[35rem]"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-center justify-center space-y-5">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-semibold">
              Oops! Page Not Found
            </h3>
            <p>The page you’re looking for doesn’t exist.</p>
          </div>
          <Link
            to="/"
            className="px-8 py-2 text-white duration-300 rounded-md bg-btnPrimary hover:bg-primary"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
