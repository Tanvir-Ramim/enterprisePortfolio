import { React } from "react";
import { useSpring, animated } from "react-spring";
import { useParams, useNavigate, Link } from "react-router-dom";

function PaymentFail() {
  const fadeIn = useSpring({
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 1000 },
  });

  const slideIn = useSpring({
    from: { transform: "translateX(-100%)" },
    to: { transform: "translateX(0%)" },
    config: { duration: 800 },
  });
  const tran_id = useParams();

  const navigate = useNavigate();
  return (
    <div className="bg-gray-100  flex items-center w-full justify-center">
      <div className="bg-gray-100 h-[80vh] flex items-center">
        <div className="bg-white p-6  md:mx-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            className="text-red-500 mx-auto"
          >
            <path
              fill="currentColor"
              d="M12 23c6.075 0 11-4.925 11-11S18.075 1 12 1S1 5.925 1 12s4.925 11 11 11M8.818 7.403L12 10.586l3.182-3.182l1.414 1.414L13.414 12l3.182 3.182l-1.415 1.414L12 13.414l-3.182 3.182l-1.415-1.414L10.586 12L7.403 8.818z"
            />
          </svg>
          <div className="text-center">
            <h3 className="md:text-2xl text-base text-gray-900 font-semibold text-center">
              Payment Failed! <br />
              Transection Id: {tran_id["*"].slice(0, 6)}
            </h3>
            <Link to="/contact">
              <p className="text-gray-600 my-2 underline">
                Kindly Contact With Us
              </p>
            </Link>
            <p> Have a great day! </p>
            <div className="py-10 text-center">
              <a
                href="/"
                className="px-12 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3"
              >
                GO BACK
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentFail;
