import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import cookie from "js-cookie";
import { IoMdClose } from "react-icons/io";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import Api from "../../Axios/api";
import { setUser } from "../../Redux/reduxSlice";
import { useDispatch } from "react-redux";

const LoginAndAccountDrawer = ({
  isAccountAndLoginOpen,
  setIsAccountAndLoginOpen,
}) => {
  const cartDrawerRef = useRef();
  const [showPass, setShowPass] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let closeDrawer = (e) => {
      if (!cartDrawerRef.current.contains(e.target)) {
        setIsAccountAndLoginOpen(false);
      }
    };
    document.addEventListener("mousedown", closeDrawer);
    return () => document.removeEventListener("mousedown", closeDrawer);
  }, [setIsAccountAndLoginOpen]);
  //######### function  #########
  //#################### formData  ########
  const [formData, setData] = useState({
    email: "",
    pass: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...formData, [name]: value });
  };
  //#################### sent Data ######
  const userLogin = async () => {
    try {
      const res = await Api.post(`/auth/login`, {
        email: formData?.email,
        password: formData?.pass,
      });

      const token = res.data.data.getToken;
      // Save the token in a cookie
      cookie.set("loginSession", token);
      dispatch(setUser(res.data.data.user));
      if (
        res.data.data.user.role.includes("Admin") ||
        res.data.data.user.role.includes("superAdmin")
      ) {
        navigate("/admin");
      } else {
        navigate(`/customer`);
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };
  //?############### google & fb login ########
  const googleLog = async () => {
    try {
      const res = await Api.get("/auth/google");
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  const facebookLog = async () => {
    try {
      const res = await Api.get("/auth/facebook");
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  //?############### google & fb login ########
  //#################### effect  ######
  // console.log(user);
  // const loginSessionCookie = cookie.get("loginSession");
  // console.log(loginSessionCookie);

  //#################### log  #########
  return (
    <div
      ref={cartDrawerRef}
      className={`fixed right-0 top-0 h-screen overflow-auto ${
        isAccountAndLoginOpen
          ? "lg:w-96 w-80 translate-x-0"
          : "w-0 translate-x-20"
      } duration-300 bg-white text-black border-r-[1px] shadow-lg p-4 z-30`}
    >
      {/* Drawer HEADER */}
      <div className="flex items-center justify-between header ">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <button
          className="flex items-center gap-1 p-2"
          onClick={() => {
            setIsAccountAndLoginOpen(false);
          }}
        >
          <span>
            <IoMdClose />
          </span>
          <span>Close</span>
        </button>
      </div>
      <hr></hr>

      <div className="gap-5 pt-8 Drawer-content">
        <div className="space-y-4">
          <div>
            <div className="space-y-1 input-group">
              <p className="text-base">
                User email <span className="text-red-600">*</span>
              </p>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="w-full p-2 border-[1px] rounded-md outline-none"
              />
            </div>

            <div className="relative space-y-1 input-group">
              <p className="text-base">
                Password <span className="text-red-600">*</span>
              </p>
              <input
                type={showPass ? "text" : "password"}
                name="pass"
                onChange={handleChange}
                className="w-full p-2 border-[1px] rounded-md outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute top-[50%] right-2 "
              >
                {showPass ? <IoEyeOutline /> : <IoEyeOffOutline />}
              </button>
            </div>
          </div>

          <button
            onClick={userLogin}
            className="w-full py-2 font-semibold text-white duration-300 rounded-md bg-btnPrimary hover:bg-primary"
          >
            Log in
          </button>
        </div>

        <div className="flex items-center justify-between mt-5">
          <Link
            to="/login"
            onClick={() => setIsAccountAndLoginOpen(false)}
            className="text-sm text-primary hover:underline"
          >
            Lost your password ?
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 mt-5">
          <div className="w-16 h-[1px] bg-gray-300"></div>
          <p className="font-semibold uppercase">Or login with</p>
          <div className="w-16 h-[1px] bg-gray-300"></div>
        </div>

        <div className="mt-5 space-y-5">
          <div className="py-2">
            <Link to="/facebook">
              <button
                onClick={facebookLog}
                className="text-white font-semibold bg-[#3b5998] hover:bg-[#27417a]  duration-300 py-2 rounded-md w-full flex items-center gap-[74px] pl-3"
              >
                <FaSquareFacebook className="w-8 h-8" />
                Facebook
              </button>
            </Link>
          </div>
          <div className="py-2">
            <Link to="/google">
              <button
                onClick={googleLog}
                className="text-white font-semibold bg-[#4285f4] hover:bg-[#2971e4] duration-300 py-2 rounded-md w-full flex items-center gap-20 pl-3"
              >
                <FcGoogle className="p-1 bg-white rounded w-7 h-7" />
                Google
              </button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-5 py-5 mt-5 border-y-2">
          <FaRegUser className="text-gray-200 w-28 h-28" />
          <div className="space-y-2 text-center">
            <p className="text-sm font-bold">No account yet ?</p>
            <Link
              to="/login"
              onClick={() => setIsAccountAndLoginOpen(false)}
              className="text-sm font-medium border-b-2 border-primary"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

LoginAndAccountDrawer.propTypes = {
  // optionalArray: PropTypes.array,
  // optionalBigInt: PropTypes.bigint,
  // optionalBool: PropTypes.bool,
  isAccountAndLoginOpen: PropTypes.bool,
  setIsAccountAndLoginOpen: PropTypes.func,
  // optionalNumber: PropTypes.number,
  // optionalObject: PropTypes.object,
  // optionalString: PropTypes.string,
  // optionalSymbol: PropTypes.symbol,
};

export default LoginAndAccountDrawer;
