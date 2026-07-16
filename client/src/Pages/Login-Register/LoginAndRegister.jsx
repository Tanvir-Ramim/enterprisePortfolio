import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import {
  IoCloseCircleSharp,
  IoEyeOffOutline,
  IoEyeOutline,
} from "react-icons/io5";
import useTitle from "../../Hooks/useTitle";
import Api from "../../Axios/api";
import { setUser } from "../../Redux/reduxSlice";
import { useDispatch } from "react-redux";
import cookie from "js-cookie";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";


const LoginAndRegister = () => {
  const [loading, setLoading] = useState(false);
  const [login, setLogin] = useState(true);
  const [resetShow, setShowR] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const param = useParams();
  const [show, setshow] = useState(false);
  const [inputValue, setInputValue] = useState({
    email: "",
    phone: "",
  });
  const [isResetPassModalOpen, setIsResetPassModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useTitle("Login and Register");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handlePassResetData = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setInputValue({ ...inputValue, [name]: value });
  };
  // send reset##########
  const passReset = async () => {
    try {
      const res = await Api.post(`/auth/reset-password-request`, {
        email: inputValue?.email,
        phone: inputValue?.phone,
      });
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  // console.log(user);
  // when modal is open,stop document scrolling
  const openResetPassModal = () => {
    setIsResetPassModalOpen(true);
  };

  // when sidebar is close,set document scrolling to "auto"
  const closeResetPassModal = () => {
    setIsResetPassModalOpen(false);
  };
  //######### function  #########

  //#################### sent Data ######
  const handleLoginRegisterData = async (data) => {
    try {
      setLoading(true);
      if (login) {
        const res = await Api.post(`/auth/login`, {
          email: data?.email,
          password: data?.password,
        });

        const token = res.data.data.getToken;
        // Save the token in a cookie
        cookie.set("loginSession", token);
        dispatch(setUser(res.data.data.user));
        if (
          res.data.data.user.role.includes("Admin") ||
          res.data.data.user.role.includes("superAdmin")
        ) {
          setLoading(false);
          navigate("/admin");
        } else {
          setLoading(false);
          navigate(`/customer`);
        }
      }

      if (!login) {
        const res = await Api.post(`/auth/signup`, data);
        setLoading(false);
        alert(res.data.message);
        setLogin(true);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      alert(error.response.data.error);
      if (error.response.status === 409) {
        setLogin(true);
      }
    }
  };
  // reset function
  const [formData, setData] = useState({
    pass: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...formData, [name]: value });
  };

  const resetPass = async () => {
    try {
      const res = await Api.post(`/auth/set-new-password/${param["*"]}`, {
        password: formData?.pass,
      });
      if (res.data.message === "Password Successfully Updated") {
        console.log("ll");
        toast.success(res.data.message);
        setshow(false);
      }
    } catch (error) {
      setshow(false);
      console.log(error);
    }
  };
  //?############### google  & fb login ########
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

  useEffect(() => {
    if (param["*"] && param["*"]?.length > 30) {
      console.log("ll");
      setShowR(true);
      openResetPassModal();
    }
  }, [param]);
  // console.log(user);
  // const loginSessionCookie = cookie.get("loginSession");
  // console.log(loginSessionCookie);

  //#################### log  #########
  return (
    <div
      className={` mt-5 ${
        isResetPassModalOpen &&
        "before:bg-black/55 before:fixed before:top-0 before:w-[100vw] before:h-[100vh] before:z-30 before:backdrop-blur-md"
      }`}
    >
      <div className="flex flex-col items-start justify-center gap-8 mx-6 mt-8 lg:flex-row lg:mx-0">
        <div className="lg:w-[30rem] w-full lg:px-4">
          <h3 className="text-lg font-semibold uppercase">
            {login ? "login" : "register"}
          </h3>
          <div className="">
            <form onSubmit={handleSubmit(handleLoginRegisterData)}>
              <div className="flex flex-col mt-4 gap-y-4">
                {/* name for regi */}
                {!login && (
                  <div className="relative flex flex-col gap-3">
                    <label className="text-sm font-normal text-gray-700">
                      Name<span className="text-red-600">*</span>
                    </label>
                    <input
                      type={"text"}
                      {...register("name", {
                        required: `${login ? false : true}`,
                      })}
                      className="border-[1px] border-gray-300 p-2 text-gray-700 text-sm outline-none rounded-md"
                    />

                    {errors.name && (
                      <span className="mt-1 text-sm font-semibold text-red-600">
                        This field is required
                      </span>
                    )}
                  </div>
                )}
                {/* name for regi end */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-normal text-gray-700">
                    {!login ? "Email address" : "Username or email address"}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    {...register("email", { required: true })}
                    className="border-[1px] border-gray-300 p-2 outline-none text-gray-700 text-sm rounded-md"
                  />
                  {errors.email && (
                    <span className="mt-1 text-sm font-semibold text-red-600">
                      This field is required
                    </span>
                  )}
                </div>
                {/* phone for regi */}
                {!login && (
                  <div className="relative flex flex-col gap-3">
                    <label className="text-sm font-normal text-gray-700">
                      Phone<span className="text-red-600">*</span>
                    </label>
                    <input
                      type={"tel"}
                      {...register("phone", {
                        required: `${login ? false : true}`,
                      })}
                      className="border-[1px] border-gray-300 p-2 text-gray-700 text-sm outline-none rounded-md"
                    />

                    {errors.phone && (
                      <span className="mt-1 text-sm font-semibold text-red-600">
                        This field is required
                      </span>
                    )}
                  </div>
                )}
                {/* phone for regi end */}
                <div className="relative flex flex-col gap-3">
                  <label className="text-sm font-normal text-gray-700">
                    Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type={!show ? "password" : "text"}
                    {...register("password", { required: true })}
                    className="border-[1px] border-gray-300 p-2 text-gray-700 text-sm outline-none rounded-md"
                  />
                  <p
                    className="absolute top-[42px] right-2 cursor-pointer"
                    onClick={() => setshow(!show)}
                  >
                    {!show ? <FaEye /> : <FaEyeSlash />}
                  </p>
                  {errors.password && (
                    <span className="mt-1 text-sm font-semibold text-red-600">
                      This field is required
                    </span>
                  )}
                </div>
                {/*########## Confirm Password  */}
                {!login && (
                  <div className="relative flex flex-col gap-3">
                    <label className="text-sm font-normal text-gray-700">
                      Confirm Password <span className="text-red-600">*</span>
                    </label>
                    <input
                      type={!show ? "password" : "text"}
                      {...register("confirmPassword", {
                        required: `${login ? false : true}`,
                      })}
                      className="border-[1px] border-gray-300 p-2 text-gray-700 text-sm outline-none rounded-md"
                    />
                    <p
                      className="absolute top-[42px] right-2 cursor-pointer"
                      onClick={() => setshow(!show)}
                    ></p>
                    {errors.password && (
                      <span className="mt-1 text-sm font-semibold text-red-600">
                        This field is required
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-8 space-y-6">
                {!login && (
                  <p className="text-sm font-semibold text-gray-500">
                    A Username will be sent to your email address.
                  </p>
                )}
                <button className="w-full p-3 text-sm font-semibold text-white uppercase duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary shadow-gray-300">
                  {loading
                    ? "Logging..."
                    : !loading && login
                    ? "log in"
                    : !loading && !login
                    ? "register"
                    : "Registering..."}
                  {/* {login ? "log in" : "register"} */}
                </button>
              </div>
            </form>
            {login && (
              <div>
                <div className="flex items-center justify-between mt-5">
                  <p
                    onClick={openResetPassModal}
                    className="text-sm font-normal cursor-pointer text-primary hover:underline"
                  >
                    Lost your password ?
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-2 mt-5 lg:gap-4">
                    <div className="lg:w-36 w-[80px] h-[1px] bg-gray-300"></div>
                    <p className="text-sm font-semibold uppercase lg:text-base">
                      Or login with
                    </p>
                    <div className="lg:w-36 w-20 h-[1px] bg-gray-300"></div>
                  </div>

                  <div className="flex items-center gap-5 mt-5">
                    <button
                      onClick={facebookLog}
                      className="text-white font-semibold bg-[#3b5998] hover:bg-[#27417a]  duration-300 py-2 rounded-md w-full flex items-center lg:gap-10 gap-5 pl-3"
                    >
                      <FaSquareFacebook className="w-8 h-8" />
                      Facebook
                    </button>
                    <button
                      onClick={googleLog}
                      className="text-white font-semibold bg-[#4285f4] hover:bg-[#2971e4] duration-300 py-2 rounded-md w-full flex items-center lg:gap-10 gap-5 pl-3"
                    >
                      <FcGoogle className="p-1 bg-white rounded w-7 h-7" />
                      Google
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* password reset modal */}
        <div
          className={`absolute z-30 right-1 md:right-8 lg:right-auto ease-in-out duration-500 lg:w-[32rem] space-y-5 bg-gray-50 p-10 rounded-lg ${
            isResetPassModalOpen ? "scale-100" : "scale-0"
          }`}
        >
          {!resetShow ? (
            <>
              <p className="text-sm lg:text-base">
                Lost your password? Please enter your username or email address.
                You will receive a link to create a new password via email.
              </p>
              <IoCloseCircleSharp
                onClick={closeResetPassModal}
                className="fixed top-0 w-5 h-5 text-red-600 cursor-pointer right-4"
              />
              <hr />
              {/************************************************ Reset*************************************************************** */}
              {/************************************************ Reset*************************************************************** */}
              <div className="space-y-5">
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-normal text-gray-700">
                    Usern email
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    onChange={handlePassResetData}
                    className="border-[1px] border-gray-300 p-2 outline-none text-gray-700 text-sm"
                  />
                  <label className="text-sm font-normal text-gray-700">
                    User mobile
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    onChange={handlePassResetData}
                    className="border-[1px] border-gray-300 p-2 outline-none text-gray-700 text-sm"
                  />
                </div>
                <button
                  onClick={passReset}
                  className="w-full p-3 text-sm font-semibold text-white uppercase duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary shadow-gray-300"
                >
                  {loading ? "Resetting..." : "Reset"}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="relative space-y-1 input-group">
                <p className="text-base">
                  Password <span className="text-red-600">*</span>
                </p>
                <IoCloseCircleSharp
                  onClick={closeResetPassModal}
                  className="fixed top-2 w-5 h-5 text-red-600 cursor-pointer right-4"
                />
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
              <button
                onClick={resetPass}
                className="w-full py-2 font-semibold text-white duration-300 rounded-md bg-btnPrimary hover:bg-primary"
              >
                Log in
              </button>
            </>
          )}
        </div>

        {/* divider */}
        <div className="flex flex-row items-center justify-center w-full h-full gap-2 lg:flex-col lg:w-auto">
          <div className="bg-gray-200 w-36 md:w-80 lg:w-[2px] lg:h-40 h-[2px]"></div>
          <p className="text-sm font-semibold text-center uppercase">or</p>
          <div className="bg-gray-200 w-36 md:w-80 lg:w-[2px]  lg:h-40 h-[2px]"></div>
        </div>

        <div className="flex flex-col items-center lg:w-[35rem] gap-5 px-4">
          <h3 className="text-lg font-semibold uppercase">
            {login ? "login" : "register"}
          </h3>
          <p className="text-sm text-center lg:text-base text-balance">
            Registering for this site allows you to access your order status and
            history. Just fill in the fields below, and we'll get a new account
            set up for you in no time. We will only ask you for information
            necessary to make the purchase process faster and easier.
          </p>
          <button
            onClick={() => {
              setLogin(!login);
            }}
            className="px-10 py-3 text-sm font-semibold uppercase transition-colors duration-500 bg-gray-100 rounded-md shadow-lg hover:bg-gray-200 "
          >
            {login ? "register" : "login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginAndRegister;
