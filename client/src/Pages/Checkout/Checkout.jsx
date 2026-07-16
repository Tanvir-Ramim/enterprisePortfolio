import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { city } from "../../Constants";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import useTitle from "../../Hooks/useTitle";
import { useSelector, useDispatch } from "react-redux";
import Api from "../../Axios/api";
import { resetCart, subTotal } from "../../Redux/reduxSlice";
import { toast } from "react-hot-toast";
import ssl from "../../assets/images/ssl.png";

const Checkout = () => {
  const [openDropDown, setOpenDropDown] = useState(false);
  const [zone, setZone] = useState([]);
  const [area, setArea] = useState([]);
  const dispatch = useDispatch();
  const cartProduct = useSelector((state) => state.reduxSlice.product);
  const sbTotal = useSelector((state) => state.reduxSlice.subTotal);
  const mk = useSelector((state) => state.reduxSlice.ship);
  const user = useSelector((state) => state.reduxSlice.user);
  const mkk = useSelector((state) => state.reduxSlice.priceInfo);
  const navigate = useNavigate();
  useTitle("Checkout");
  const meow = {
    city_id: 1,
    city_name: "Dhaka",
  };
  const products = cartProduct?.map((item) => ({
    id: item?.item?._id,
    name: item?.item?.productName,
    SKU: item?.item?.SKU,
    quantity: item?.quantity,
    image: item?.item?.productImage,
    price: item?.isCouponApplied
      ? item?.item?.couponPrice
      : item?.item?.isProductOccasion
      ? item?.item?.productOccasionally?.offerPrice
      : item?.item?.price,
    discount: item?.isCouponApplied
      ? item?.item?.price - item?.item?.couponPrice
      : item?.item?.isProductOccasion
      ? item?.item?.price - item?.item?.productOccasionally?.offerPrice
      : item?.item?.discount,
  }));

  // ############ Form Data #############

  const {
    register,
    formState: { errors },
    handleSubmit,

    getValues,
  } = useForm();
  // #############Courier Location#############
  const mx = getValues();
  const cityo = mx?.disc && JSON.parse(mx?.disc)?.city_id;
  const zoneo = mx?.city && JSON.parse(mx?.city)?.zone_id;
  const areao = mx?.area && JSON.parse(mx?.area)?.area_id;

  const handleInputs = async (data) => {
    if (!data?.payment_method) {
      alert("Choose Payment Option");
      return;
    }
    console.log(data);
    if (mk.type.split("-")[0] === "In") {
      data.disc = JSON.stringify(meow);
    }
    try {
      let res;
      if (data?.payment_method === "Cash-On-Delivery") {
        res = await Api.post(`/order`, {
          formData: data,
          userId: user?._id ? user?._id : "",
          priceInfo: JSON.stringify(mkk),
          products: JSON.stringify(products),
        });
      }

      if (data?.payment_method === "SSL") {
        // console.log("Ami SSL");
        res = await Api.post(`/ssl-payment`, {
          formData: data,
          userId: user.userId ? user.userId : "",
          priceInfo: JSON.stringify(mkk),
          products: JSON.stringify(products),
        });
      }

      if (res.status === 200) {
        dispatch(resetCart());
        toast.success("Order Placed successfully, Check Your Email");
        navigate("/shop/:brandName/:categoryName");
        window.open(res.data.url, "_blank");
      }
      if (res.status === 201) {
        console.log(res.status);
        dispatch(resetCart());
        toast.success("Order Placed successfully, Check Your Email");
        navigate(`/thank-you/${res.data.data._id}`);
      }
    } catch (error) {
      if (error.response.status === 400) {
        alert(error.response.data.message);
      }
      console.log(error);
    }
  };

  //############## api call start#################
  const getCZone = async (idx) => {
    let id;
    if (idx === 0) {
      return;
    } else if (mk.type.split("-")[0] === "In") {
      id = 1;
    } else {
      id = idx;
    }
    try {
      const res = await Api.get(`/courier-pathao/zone/${id}`);
      setZone(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  const getCArea = async (id) => {
    if (id === 0) {
      return;
    }
    try {
      const res = await Api.get(`/courier-pathao/area/${id}`);
      setArea(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  //############## api call  end#################
  //################ effect satr #############

  useEffect(() => {
    if (+cityo === 30000) {
      return;
    }
    getCZone(+cityo);
  }, [cityo]);

  useEffect(() => {
    if (+zoneo === 0) {
      return;
    }
    getCArea(+zoneo);
  }, [zoneo]);

  //################ effect end #############
  // useEffect(() => {
  //   if (cartProduct?.length === 0) {
  //     alert("Your cart is empty. First, add something to cart");
  //     setTimeout(() => {
  //       navigate("/shop/:brandName/:categoryName");
  //     }, 1000);
  //   }
  //   dispatch(subTotal(cartProduct));
  // }, [cartProduct]);
  //################ log start #############

  //################ log end #############
  return (
    <div className="container mx-auto mt-5">
      <div className="flex items-center cursor-pointer justify-center gap-2 p-6 text-xs font-bold text-gray-300 bg-black sm:gap-4 lg:text-xl sm:p-10 ">
        <Link
          to="/cart"
          className="uppercase whitespace-nowrap hover:text-white"
        >
          Shopping Cart
        </Link>
        <FaArrowRightLong />
        <p
          className={`${
            location.pathname === "/checkout"
              ? "text-white relative before:absolute before:bottom-0 before:bg-primary before:h-[2px] before:w-full"
              : "text-gray-300"
          } uppercase`}
        >
          Checkout
        </p>
        <FaArrowRightLong />
        <p title="Complete Order" className="uppercase whitespace-nowrap">
          Order Complete
        </p>
      </div>
      <form
        onSubmit={handleSubmit(handleInputs)}
        className="flex flex-col gap-5 mx-3 mt-8 xl:flex-row xl:items-start items-center lg:mx-auto justify-center"
      >
        {" "}
        <div className="space-y-8 lg:w-[50rem]">
          <h3 className="text-xl font-bold uppercase">Billing Details</h3>
          <div className="space-y-1 lg:space-y-5">
            <div className="space-y-3">
              <label className="text-sm font-normal text-gray-700">
                Name <span className="text-red-600">*</span>
              </label>
              <input
                type={"text"}
                {...register("name", { required: true })}
                className={`border-[1px] border-gray-300 p-2  text-sm w-full outline-none placeholder:font-light`}
              />
              {errors.name && (
                <p className="mt-1 font-semibold text-red-600">
                  This field is required
                </p>
              )}
            </div>
            <div className="space-y-3">
              <label className="text-sm font-normal text-gray-700">
                Company Name <span className="text-primary">(Optional)</span>
              </label>
              <input
                type={"text"}
                {...register("company")}
                className={`border-[1px] border-gray-300 p-2 text-sm w-full outline-none placeholder:font-light`}
              />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-normal text-gray-700">
                Country / Region <span className="text-red-600">*</span>
              </label>
              <input
                defaultValue="Bangladesh"
                disabled
                className={`border-[1px] border-gray-300 p-2 text-sm w-full outline-none placeholder:font-light`}
              />
            </div>
            {/*city_name */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                District <span className="text-red-600">*</span>
              </label>

              <div
                onClick={() => setOpenDropDown(!openDropDown)}
                className="flex justify-between items-center border-[1px] border-gray-300 p-2 "
              >
                <div className="lg:w-[48rem] w-full">
                  <select
                    type="text"
                    {...register("disc", { required: false })}
                    disabled={mk?.type?.split("-")[0] === "In" ? true : false}
                    className="w-full text-sm bg-transparent outline-none placeholder:font-light"
                  >
                    {city?.map((city, i) => (
                      <option
                        key={i}
                        value={
                          mk?.type?.split("-")[0] === "In"
                            ? JSON.stringify(meow)
                            : JSON.stringify(city)
                        }
                      >
                        {mk?.type?.split("-")[0] === "In"
                          ? "Dhaka"
                          : city?.city_name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.disc && (
                  <p className="mt-1 font-semibold text-red-600">
                    This field is required
                  </p>
                )}
              </div>
            </div>
            {/* select a zone_name dropdown */}
            <div className="relative flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Town / City <span className="text-red-600">*</span>
              </label>
              <div
                onClick={() => setOpenDropDown(!openDropDown)}
                className="flex justify-between items-center border-[1px] border-gray-300 p-2 "
              >
                <div className="lg:w-[48rem] w-full">
                  <select
                    type="text"
                    {...register("city", { required: true })}
                    className="w-full text-sm bg-transparent outline-none placeholder:font-light"
                  >
                    {zone?.map((city, i) => (
                      <option key={i} value={JSON.stringify(city)}>
                        {" "}
                        {city?.zone_name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.city && (
                  <p className="mt-1 font-semibold text-red-600">
                    This field is required
                  </p>
                )}
              </div>
            </div>
            {/* select a area_name dropdown */}
            <div className="relative flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Area <span className="text-red-600">*</span>
              </label>
              <div
                onClick={() => setOpenDropDown(!openDropDown)}
                className="flex justify-between items-center border-[1px] border-gray-300 p-2 "
              >
                <div className="lg:w-[48rem] w-full">
                  <select
                    type="text"
                    {...register("area", { required: true })}
                    className="w-full text-sm bg-transparent outline-none placeholder:font-light"
                  >
                    {area?.map((city, i) => (
                      <option key={i} value={JSON.stringify(city)}>
                        {" "}
                        {city?.area_name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.city && (
                  <p className="mt-1 font-semibold text-red-600">
                    This field is required
                  </p>
                )}
              </div>
            </div>
            {/* select a address dropdown */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Address <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                {...register("address", { required: true })}
                placeholder="House number and street name"
                className={`border-[1px] border-gray-300 p-2  text-sm w-full outline-none placeholder:font-light`}
              />
              {errors.address && (
                <p className="mt-1 font-semibold text-red-600">
                  This field is required
                </p>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Postcode / ZIP <span className="text-primary">(Optional)</span>
              </label>
              <input
                type="text"
                {...register("postcode")}
                className={`border-[1px] border-gray-300 p-2  text-sm w-full outline-none placeholder:font-light`}
              />
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Phone <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                {...register("phone", { required: true })}
                className={`border-[1px] border-gray-300 p-2  text-sm w-full outline-none placeholder:font-light`}
              />
              {errors.phone && (
                <p className="mt-1 font-semibold text-red-600">
                  This field is required
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-sm font-normal text-gray-700">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                {...register("email", { required: true })}
                className={`border-[1px] border-gray-300 p-2 text-sm w-full outline-none placeholder:font-light`}
              />
              {errors.email && (
                <p className="mt-1 font-semibold text-red-600">
                  This field is required
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold uppercase">
              Additional Information
            </h3>
            <label className="text-sm font-normal text-gray-700">
              Order notes <span className="text-primary">(Optional)</span>
            </label>
            <textarea
              rows={5}
              {...register("note")}
              placeholder="Notes about your order, e.g special notes for delivery..."
              className="border-[1px] border-gray-300 p-2 text-sm w-full outline-none placeholder:font-light"
            />
          </div>
        </div>
        {/* order summary */}
        <div className="bg-gray-50 sm:p-6 p-3 shadow-lg lg:w-[50rem] h-auto space-y-5 rounded-md">
          {/*  Your Order */}
          <h3 className="text-xl font-bold text-center uppercase pb-5 md:pb-0">
            Your Order
          </h3>
          <div>
            <div className="flex justify-between flex-nowrap">
              <h4 className="text-xl font-semibold">Product</h4>
              <h4 className="text-xl font-semibold">Subtotal</h4>
            </div>
            {cartProduct?.map((info, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                  {info?.item?.productName}
                  <p className="text-red-600 ">
                    <span>x</span>
                    {info?.quantity}
                  </p>
                </div>
                <p className="flex items-center text-sm text-gray-500">
                  {" "}
                  {info?.isCouponApplied ? (
                    <>
                      <span className=" font-semibold text-sm text-start text-green-600 mr-12">
                        {" "}
                        Coupon Applied
                      </span>
                      {info?.item?.couponPrice * info?.quantity}
                    </>
                  ) : info?.item?.isProductOccasion ? (
                    <div>
                      <span className=" font-semibold text-sm text-yellow-600 mr-12 ">
                        {info?.item?.productOccasionally?.occasionName} offer{" "}
                      </span>
                      Tk.
                      {info?.item?.productOccasionally?.offerPrice}
                    </div>
                  ) : (
                    info?.item?.price * info?.quantity
                  )}
                </p>
              </div>
            ))}
            <hr />

            <hr />
            <div className="py-5 space-y-3">
              <div className=" flex justify-between items-center">
                <p className="font-semibold">Per/(Kg):</p>{" "}
                <p>
                  <span>Tk.</span>
                  {mk.unit}
                </p>
              </div>
              <div className=" flex justify-between items-center">
                <p className="font-semibold">Total-Weight:</p>{" "}
                <p>({mk.weight} Kg)</p>
              </div>
              <div className=" flex justify-between items-center">
                <p className="font-semibold">Shipping-Cost:</p>{" "}
                <p>
                  <span>Tk.</span>
                  {mk.cost}
                </p>
              </div>
              <div className=" flex justify-between items-center">
                <p className="font-semibold">Shipping-Type:</p> <p>{mk.type}</p>
              </div>
            </div>
            <hr />
            <div className="flex items-center justify-between gap-20 py-5">
              <h3 className="text-lg font-semibold sm:text-xl">Total</h3>
              <p className="flex items-center text-lg font-semibold sm:text-xl text-primary">
                Tk.
                {sbTotal + (mk.cost ? mk.cost : 0)}
              </p>
            </div>
          </div>

          {/* Payment Method start */}
          <div className="space-y-5">
            <h3 className="text-2xl font-semibold">Payment method</h3>
            {mk?.type?.slice(0, 9) !== "Out-Dhaka" ? (
              <>
                <div className="space-y-1 ">
                  <div className="flex items-center gap-2 mb-2 w-[30%]  bg-gray-300 px-3 py-2 rounded-md hover:bg-sky-500 duration-500 cursor-pointer my-3">
                    <input
                      type="radio"
                      {...register("payment_method")}
                      name="payment_method"
                      value={"Cash-On-Delivery"}
                      id="cash"
                    />

                    <p>Cash on delivery</p>
                  </div>
                  <p className="text-sm text-red-500 ">
                    ক্যাশ & ডেলিভারি শুধু মাত্র ঢাকা মধ্যে এবং ওয়্যারহাউস থেকে
                    কালেক্ট এর জন্য প্রযোজ্য
                  </p>
                </div>

                <div className="space-y-1">
                  <img src={ssl} />
                  <div className="w-[50%] flex items-center gap-2 bg-gray-300 px-3 py-2 rounded-md hover:bg-sky-500 duration-500 cursor-pointer my-3">
                    <input
                      type="radio"
                      {...register("payment_method")}
                      name="payment_method"
                      value={"SSL"}
                      id="SSL"
                    />
                    <p>
                      {mk?.type?.slice(0, 10) === "Ware-House"
                        ? "Pay advance with SSL commerz"
                        : "Pay full with SSL commerz"}

                      <span className="text-sm text-primary">
                        (Tk. {sbTotal + (mk?.cost ? mk?.cost : 0)})
                      </span>
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <img src={ssl} />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 bg-gray-300 px-3 py-2 rounded-md hover:bg-sky-500 duration-500 cursor-pointer my-3">
                    <input
                      type="radio"
                      {...register("payment_method")}
                      name="payment_method"
                      value={"SSL"}
                      id="SSL"
                      className="cursor-pointer"
                    />
                    <p>
                      Pay partial{" "}
                      <span className="text-sm text-primary">
                        (Tk. {mk?.cost ? mk?.cost : 0})
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-gray-300 px-3 py-2 rounded-md hover:bg-sky-500 duration-500 cursor-pointer my-3">
                    <input
                      type="radio"
                      {...register("payment_method")}
                      name="payment_method"
                      value={"SSL"}
                      id="SSL"
                      className="cursor-pointer"
                    />
                    <p>
                      Pay full{" "}
                      <span className="text-sm text-primary">
                        (Tk. {sbTotal + (mk.cost ? mk.cost : 0)})
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-red-500  ">
                  ঢাকার বাহিরে জন্য অবশ্যই ডেলিভারি ফী অথবা ফুল পেমেন্ট আবশ্যক
                </p>
              </div>
            )}
          </div>
          <hr />
          <p>
            Your personal data will be used to process your order, support your
            experience throughout this website, and for other purposes described
            in our{" "}
            <Link to="/privacy" className="font-bold underline">
              privacy policy
            </Link>
            .
          </p>
          <button className="w-full p-3 text-sm font-semibold text-white uppercase transition-colors duration-300 rounded-md shadow-xl bg-btnPrimary hover:bg-primary">
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
