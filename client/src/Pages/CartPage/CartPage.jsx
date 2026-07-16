import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";

import { IoCloseCircleSharp } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import useTitle from "../../Hooks/useTitle";
import { useSelector, useDispatch } from "react-redux";
import {
  incrementProduct,
  decrementCart,
  deleteCart,
  resetCart,
  subTotal,
  couponDis,
  shipping,
  priceInfo,
} from "../../Redux/reduxSlice";
import { useEffect, useState } from "react";
import Api from "../../Axios/api";
import toast from "react-hot-toast";

const CartPage = () => {
  const [rend, setrend] = useState(0);
  const [ship, setShip] = useState(0);
  const [shipPP, setShippp] = useState({});

  const dispatch = useDispatch();
  const cartProduct = useSelector((state) => state.reduxSlice.product);
  const sbTotal = useSelector((state) => state.reduxSlice.subTotal);
  const mk = useSelector((state) => state.reduxSlice.ship);

  const navigate = useNavigate();
  useTitle("Cart");
  const getWare = async () => {
    try {
      const res = await Api.get(`/ship`);
      setShippp(res.data.data[0]);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    dispatch(subTotal(cartProduct));
    dispatch(priceInfo());
    dispatch(shipping([mk?.unit, mk.type]));
    setrend(0);
  }, [rend > 0]);

  useEffect(() => {
    getWare();
    if (Number(ship)) {
      dispatch(shipping([mk?.unit, mk.type]));
      dispatch(priceInfo());
    }
  }, [ship, dispatch]);
  //###################log#####################
  //###################log#####################

  return (
    <div className="container mx-auto mt-5 lg:mt-0">
      <div className="flex items-center justify-center gap-2 p-6 text-xs font-bold text-gray-300 bg-black sm:gap-4 lg:text-xl sm:p-10">
        <p
          className={`uppercase whitespace-nowrap ${
            location.pathname === "/cart"
              ? "text-white relative before:absolute before:bottom-0 before:bg-primary before:h-[2px] before:w-full"
              : "text-gray-300"
          }`}
        >
          Shopping Cart
        </p>
        <FaArrowRightLong />
        <div
          onClick={() => {
            if (cartProduct?.length === 0) {
              alert("Your cart is empty. First, add something to cart");
              setTimeout(() => {
                navigate("/shop/:brandName/:categoryName");
              });
              return;
            } else {
              if (Number(ship) > 0 || mk.unit > 0) {
                navigate("/checkout");
                dispatch(priceInfo());
              } else {
                alert("Select Shipping Option");
                return;
              }
            }
          }}
          className="uppercase hover:text-white"
        >
          Checkout
        </div>
        <FaArrowRightLong />
        <p className="uppercase whitespace-nowrap">Order Complete</p>
      </div>
      {/* device*/}
      <div className="flex flex-col gap-10 mx-6 mt-8 lg:container lg:mx-auto xl:flex-row lg:gap-5 xl:items-start items-center xl:flex-nowrap  justify-center">
        <div>
          {/* cart summary for large device*/}
          <div className="lg:w-[60rem] xl:w-[68rem] w-auto overflow-auto lg:block hidden ml-1">
            {cartProduct?.length > 0 ? (
              <div className="w-full text-sm text-gray-500 bg-white">
                <div className=" bg-gray-50">
                  <div className="flex border-[1px]">
                    <div className="w-[181px] px-6 py-4 font-medium text-gray-900 border-r-[1px] flex items-center justify-center">
                      Action
                    </div>
                    <div className="w-[311px] px-6 py-4 font-medium text-gray-900 border-r-[1px] flex items-center justify-center">
                      Product
                    </div>
                    <div className="w-[181px] px-6 py-4 font-medium text-gray-900 border-r-[1px] flex items-center justify-center">
                      Offer Price
                    </div>
                    <div className="w-[181px] px-6 py-4 font-medium text-gray-900 border-r-[1px] flex items-center justify-center">
                      Quantity
                    </div>
                    <div className="w-[181px] px-6 py-4 font-medium text-gray-900 border-r-[1px] flex items-center text-center">
                      Discount Amount
                    </div>
                    <div className="w-[181px] px-6 py-4 font-medium text-gray-900 flex items-center justify-center">
                      Subtotal
                    </div>
                  </div>
                  {cartProduct?.map((product, i) => (
                    <div
                      key={i}
                      title={product?.isCouponApplied && "Your Coupon Applied"}
                      className={`border-[1px] border-t-0 duration-300  flex ${
                        product?.isCouponApplied
                          ? "bg-orange-200 hover:bg-orange-300 duration-300"
                          : "bg-gray-50"
                      } `}
                    >
                      <div className="w-[181px]  border-r-[1px] px-6 py-4 flex items-center justify-center">
                        <IoCloseCircleSharp
                          onClick={() => {
                            dispatch(deleteCart(product)), setrend(1);
                          }}
                          className="w-5 h-5 mx-auto text-center text-red-600 cursor-pointer"
                        />
                      </div>

                      <div className="w-[311px] gap-3 px-6 py-4 font-normal text-gray-900 border-r-[1px] flex items-center flex-col justify-center">
                        <div className=" flex items-center gap-3 justify-center">
                          <img
                            src={product?.item?.productImage}
                            alt="product image"
                            className="object-cover w-16 h-16"
                          />
                          <div className="flex flex-col items-start">
                            <p className="text-sm font-semibold">
                              {product?.item?.productName}
                            </p>
                            {product?.item?.isProductOccasion ? (
                              <p className="line-through">
                                Tk.
                                {product?.item?.price + product?.item?.discount}
                              </p>
                            ) : !product?.isCouponApplied &&
                              product?.item.isProductCoupon ? (
                              <p className="text-xs text-red-600">
                                Apply your coupon
                              </p>
                            ) : (
                              <div
                                className={`text-sm font-semibold text-gray-500 flex items-end`}
                              >
                                {product?.item?.discount > 0 && (
                                  <p
                                    className={`${
                                      product?.item?.discount > 0 &&
                                      "line-through"
                                    }`}
                                  >
                                    Tk.
                                    {product?.item?.price +
                                      product?.item?.discount}
                                  </p>
                                )}
                                <span className="ml-1 text-xs">
                                  Tk.{product?.item?.price}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        {product?.item?.isProductCoupon &&
                          !product?.isCouponApplied && (
                            <div className="flex flex-col gap-2">
                              <input
                                type="text"
                                onChange={(e) => {
                                  if (
                                    product?.item?.productCoupon?.couponCode.includes(
                                      e.target.value
                                    )
                                  ) {
                                    const coupon =
                                      product?.item?.productCoupon
                                        ?.couponDiscount[
                                        product?.item?.productCoupon?.couponCode.indexOf(
                                          e.target.value
                                        )
                                      ];
                                    dispatch(
                                      couponDis({
                                        coupon: coupon,
                                        item: product,
                                      })
                                    );

                                    setrend(2);
                                    toast.success(
                                      `${coupon} tk. Coupon for this ${product?.item?.productName}`
                                    );
                                  } else {
                                    console.log("mu");
                                  }
                                }}
                                className="outline-none border-[1px] px-2 rounded-md py-3 text-white bg-btnPrimary lg:py-auto"
                                placeholder="Coupon Code"
                              />
                            </div>
                          )}
                      </div>

                      <div className="w-[181px] px-6 py-4 border-r-[1px] flex items-center justify-center">
                        <div className="flex items-center justify-center gap-1">
                          {product?.item?.isProductOccasion ? (
                            <div>
                              <p className=" font-semibold text-sm text-yellow-600">
                                {
                                  product?.item?.productOccasionally
                                    ?.occasionName
                                }{" "}
                              </p>
                              <p>
                                Tk.
                                {product?.item?.productOccasionally?.offerPrice}
                              </p>
                            </div>
                          ) : (
                            `Tk.${product?.item?.price}`
                          )}
                        </div>
                      </div>
                      <div className="w-[181px] px-6 py-4 border-r-[1px] flex items-center justify-center">
                        <div className="flex border-[1px] items-center justify-center mx-auto rounded-md">
                          <button
                            onClick={() => {
                              dispatch(decrementCart(product)), setrend(1);
                            }}
                            className="border-r-[1px] p-2 hover:bg-primary hover:text-white transition-colors duration-500 cursor-pointer w-full"
                          >
                            -
                          </button>
                          <p className="p-2">{product?.quantity}</p>
                          <button
                            onClick={() => {
                              dispatch(incrementProduct(product)), setrend(2);
                            }}
                            className="border-l-[1px] p-2 hover:bg-primary hover:text-white transition-colors duration-500 cursor-pointer w-full"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {product?.item?.isProductOccasion ? (
                        <div className="w-[181px] px-6 py-4 border-r-[1px] flex items-center justify-center">
                          <p className="flex items-center justify-center gap-1 text-sm font-semibold text-primary">
                            Tk.
                            {product?.item?.price +
                              product?.item?.discount -
                              product?.item?.productOccasionally
                                ?.offerPrice}{" "}
                          </p>
                        </div>
                      ) : (
                        <div className="w-[181px] px-6 py-4 border-r-[1px] flex items-center justify-center">
                          {product?.item?.discount ? (
                            <p className="flex items-center justify-center gap-1 text-sm font-semibold text-primary">
                              Tk.{product?.item?.discount}
                            </p>
                          ) : (
                            0
                          )}
                        </div>
                      )}
                      <section id="table-subtotal">
                        <div className="px-6 py-4 w-[181px] flex items-center justify-center">
                          {product?.item?.isProductOccasion ? (
                            <p className="flex items-center justify-center gap-1 text-xl font-semibold text-primary">
                              Tk.
                              {parseInt(product?.quantity) *
                                parseInt(
                                  product?.item?.productOccasionally?.offerPrice
                                )}
                            </p>
                          ) : (
                            <p className="flex items-center justify-center gap-1 text-xl font-semibold text-primary">
                              Tk.
                              {product?.isCouponApplied &&
                                parseInt(product?.quantity) *
                                  parseInt(product?.item?.couponPrice)}
                              {!product?.isCouponApplied &&
                                parseInt(product?.quantity) *
                                  parseInt(product?.item?.price)}
                            </p>
                          )}
                        </div>
                      </section>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-5 pt-12 modal-content">
                <Icon
                  className="text-gray-300 w-28 h-28"
                  icon="mdi:cart-remove"
                />
                <div className="space-y-5 text-center">
                  <p className="mb-5">No products in the cart</p>
                  <Link
                    className="px-3 py-2 text-white rounded-md bg-btnPrimary"
                    to="/shop/:brandName/:categoryName"
                  >
                    Return To Shop
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/*cart summary for  samll device*/}
          <div className="lg:hidden">
            {cartProduct?.length > 0 ? (
              <div className="space-y-5 flex md:flex-row flex-col flex-wrap gap-5">
                {cartProduct?.map((product, i) => (
                  <div
                    key={i}
                    title={product?.isCouponApplied && "Your Coupon Applied"}
                    className={`relative p-2 pr-6 rounded-md shadow-lg ${
                      product?.isCouponApplied ? "bg-orange-200 " : "bg-gray-50"
                    }`}
                  >
                    <div className=" flex flex-col items-center justify-between gap-5 mb-2">
                      <div className="space-y-1">
                        <img
                          src={product?.item?.productImage}
                          alt="product image"
                          className="object-cover w-28 h-28 mx-auto md:mx-0 "
                        />
                        <div className="flex flex-col items-start">
                          <p className="text-sm font-semibold">
                            {product?.item?.productName}
                          </p>
                          {product?.item?.isProductOccasion ? (
                            <p className="line-through ">
                              Tk.
                              {product?.item?.price + product?.item?.discount}
                            </p>
                          ) : !product?.isCouponApplied &&
                            product?.item.isProductCoupon ? (
                            <p className="text-xs text-red-600">
                              Apply your coupon
                            </p>
                          ) : (
                            <div
                              className={`text-sm font-semibold text-gray-500 flex items-end`}
                            >
                              {product?.item?.discount > 0 && (
                                <p
                                  className={`${
                                    product?.item?.discount > 0 &&
                                    "line-through"
                                  }`}
                                >
                                  Tk.
                                  {product?.item?.price +
                                    product?.item?.discount}
                                </p>
                              )}
                              <span className="ml-1 text-xs">
                                Tk.{product?.item?.price}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className="absolute left-2 top-2 ">
                          <span
                            onClick={() => {
                              dispatch(deleteCart(product)), setrend(1);
                            }}
                            className="cursor-pointer"
                          >
                            <IoCloseCircleSharp className="w-5 h-5 text-red-600" />
                          </span>
                        </div>
                        <div className="flex justify-between gap-2 py-2 items-center">
                          <p className="text-xs font-semibold capitalize">
                            Offer Price
                          </p>
                          {product?.item?.isProductOccasion ? (
                            <div>
                              <p className=" font-semibold text-sm text-yellow-600">
                                {
                                  product?.item?.productOccasionally
                                    ?.occasionName
                                }{" "}
                              </p>
                              <p className="text-sm">
                                Tk.
                                {product?.item?.productOccasionally?.offerPrice}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm">
                              Tk. {product?.item?.price}
                            </p>
                          )}
                        </div>
                        <hr />

                        <hr />
                        {product?.item?.isProductOccasion ? (
                          <div className="flex justify-between gap-2 py-2 items-center">
                            <p className="text-xs font-semibold capitalize">
                              Dis. Amount
                            </p>

                            <p className="flex items-center justify-center gap-1 text-sm font-semibold text-primary">
                              {" "}
                              Tk.{" "}
                              {product?.item?.price +
                                product?.item?.discount -
                                product?.item?.productOccasionally?.offerPrice}
                            </p>
                          </div>
                        ) : (
                          <div className="flex justify-between gap-2 py-2">
                            <p className="text-xs font-semibold capitalize">
                              Dis. Amount
                            </p>
                            {product?.item?.discount ? (
                              <p className="flex items-center justify-center gap-1 text-sm font-semibold text-primary">
                                {" "}
                                Tk.{product?.item?.discount}
                              </p>
                            ) : (
                              0
                            )}
                          </div>
                        )}
                        <hr />

                        <div className="flex items-center justify-between w-full py-2">
                          <div className="flex border-[1px] w-full rounded-md">
                            <button
                              onClick={() => {
                                product?.quantity !== 1 &&
                                  dispatch(decrementCart(product)),
                                  setrend(1);
                              }}
                              className="border-r-[1px] w-1/3 hover:bg-primary hover:text-white transition-colors duration-500 cursor-pointer"
                            >
                              -
                            </button>
                            <p className="w-1/3 p-2 text-center">
                              {product?.quantity}
                            </p>
                            <button
                              onClick={() => {
                                dispatch(incrementProduct(product)), setrend(2);
                              }}
                              className="border-l-[1px] w-1/3 p-2 hover:bg-primary hover:text-white transition-colors duration-500 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        {product?.item?.isProductCoupon &&
                          !product?.isCouponApplied && (
                            <div className=" ">
                              <input
                                type="text"
                                onChange={(e) => {
                                  if (
                                    product?.item?.productCoupon?.couponCode.includes(
                                      e.target.value
                                    )
                                  ) {
                                    const coupon =
                                      product?.item?.productCoupon
                                        ?.couponDiscount[
                                        product?.item?.productCoupon?.couponCode.indexOf(
                                          e.target.value
                                        )
                                      ];
                                    dispatch(
                                      couponDis({
                                        coupon: coupon,
                                        item: product,
                                      })
                                    );

                                    setrend(2);
                                    console.log("coupon:", coupon);
                                    toast.success(
                                      `${coupon} tk. Coupon for this ${product?.item?.productName}`
                                    );
                                  } else {
                                    console.log("mu");
                                  }
                                }}
                                className="outline-none text-sm border-[1px] px-2 rounded-md py-1 w lg:py-auto w-36 bg-btnPrimary text-white"
                                placeholder="coupon code"
                              />
                            </div>
                          )}
                        <div className="flex justify-between mt-2 items-center">
                          <p className="text-xs font-semibold capitalize">
                            SubTotal
                          </p>
                          <section id="table-subtotal">
                            <div>
                              {product?.item?.isProductOccasion ? (
                                <p className="text-sm font-semibold text-primary">
                                  Tk.
                                  {parseInt(product?.quantity) *
                                    parseInt(
                                      product?.item?.productOccasionally
                                        ?.offerPrice
                                    )}
                                </p>
                              ) : (
                                <p className="text-sm font-semibold text-primary">
                                  Tk.
                                  {product?.isCouponApplied &&
                                    parseInt(product?.quantity) *
                                      parseInt(product?.item?.couponPrice)}
                                  {!product?.isCouponApplied &&
                                    parseInt(product?.quantity) *
                                      parseInt(product?.item?.price)}
                                </p>
                              )}
                            </div>
                          </section>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-5 pt-12 modal-content">
                <Icon
                  className="text-gray-300 w-28 h-28"
                  icon="mdi:cart-remove"
                />
                <div className="space-y-5 text-center">
                  <p className="mb-5">No products in the cart</p>
                  <Link
                    className="px-3 py-2 text-white rounded-md bg-btnPrimary"
                    to="/shop/:brandName/:categoryName"
                  >
                    Return To Shop
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* promo code*/}
          {cartProduct.length > 0 && (
            <div className="flex flex-col items-center justify-between mt-8 lg:flex-row lg:p-5 lg:mt-0 gap-y-3">
              <div className="flex flex-col w-full gap-3 lg:w-auto lg:flex-row"></div>
              <button
                onClick={() => {
                  dispatch(resetCart()), dispatch(priceInfo());
                }}
                className="w-full px-6 py-3 text-sm font-semibold text-white capitalize transition-colors duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary lg:w-auto"
              >
                reset cart
              </button>
            </div>
          )}
          {/* )} */}
        </div>

        {/* cart totals */}
        <div className="w-full xl:w-[30rem] border-[1px] p-2  rounded-md shadow-lg mx-auto">
          <h3 className="text-xl font-bold text-center uppercase pb-5 md:pb-0">
            Cart Totals
          </h3>
          <div className="p-3 bg-white rounded-md sm:p-5">
            <div className="flex items-center justify-between gap-20 py-5">
              <h6 className="text-sm font-semibold">Subtotal</h6>
              <p className="flex items-center text-sm font-semibold text-primary">
                Tk.{sbTotal}
              </p>
            </div>
            <hr />
            <div className="space-y-4 py-5">
              <h6 className="text-sm font-semibold">Shipping</h6>
              <div className="space-y-2">
                <div className="flex items-start gap-1">
                  <p className="text-sm font-medium text-black capitalize ">
                    Weight based shipping:{" "}
                  </p>
                </div>
                <div className="text-xs font-medium  ">
                  <p
                    onClick={() => {
                      setShip(shipPP?.inDhaka);

                      dispatch(
                        shipping([
                          shipPP?.inDhaka,
                          `In-Dhaka-${shipPP?.inDhaka}`,
                        ])
                      );
                    }}
                    className="mb-2 shadow-md rounded bg-gray-300 py-2 p-1 cursor-pointer  w-full hover:bg-sky-500 duration-500"
                    title="Select One Option"
                  >
                    In-Dhaka{" "}
                    <span className="text-xs  ml-4 font-normal text-primary">
                      Tk.{shipPP?.inDhaka}
                    </span>
                  </p>
                  <p
                    onClick={() => {
                      setShip(shipPP?.outDhaka);

                      dispatch(
                        shipping([
                          shipPP?.outDhaka,
                          `Out-Dhaka-${shipPP?.outDhaka}`,
                        ])
                      );
                    }}
                    className="mb-2 shadow-md rounded bg-gray-300 py-2 p-2 cursor-pointer w-full hover:bg-sky-500 duration-500"
                    title="Select One Option"
                  >
                    Out-Dhaka{" "}
                    <span className="text-xs ml-4 font-normal text-primary">
                      Tk.{shipPP?.outDhaka}
                    </span>
                  </p>
                </div>

                <div className="space-y-3 gap-3">
                  <p className="text-sm font-medium text-black capitalize whitespace-normal sm:whitespace-nowrap">
                    pickup from warehouse{" "}
                  </p>
                  <div className="space-y-3">
                    {shipPP?.wareHouse?.map((item, i) => (
                      <div
                        key={i}
                        className="bg-gray-300 px-2 rounded flex items-center justify-between hover:bg-sky-500 duration-500"
                      >
                        <label>
                          {item?.location}{" "}
                          <span className="text-xs">
                            ({item?.pickingPrice} Tk./kg)
                          </span>
                        </label>
                        <input
                          type="radio"
                          onChange={() => {
                            setShip(item?.pickingPrice);

                            dispatch(
                              shipping([
                                item?.pickingPrice,
                                `${item?.location}-Ware-House-${item?.pickingPrice}`,
                              ])
                            );
                          }}
                          name="shipping"
                          id="warehouse_based"
                          value="warehouse_based"
                          className="mt-1"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <hr />
            <div className="py-5 space-y-3">
              <div className="text-sm flex justify-between items-center">
                <p className="font-semibold">Per/(Kg) {mk.type && mk.type}</p>{" "}
                <p>
                  <span>Tk.</span>
                  {mk.unit}
                </p>
              </div>
              <div className="text-sm flex justify-between items-center">
                <p className="font-semibold">Total-Weight:</p>{" "}
                <p>({mk.weight} Kg)</p>
              </div>
              <div className="text-sm flex justify-between items-center">
                <p className="font-semibold">Shipping-Cost:</p>{" "}
                <p>
                  <span>Tk.</span>
                  {mk.cost}
                </p>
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

          <button
            title={
              Number(ship) > 0 || mk.unit > 0 ? false : "Select Shipping Option"
            }
            onClick={() => {
              if (cartProduct?.length === 0) {
                alert("Your cart is empty. First, add something to cart");
                setTimeout(() => {
                  navigate("/shop/:brandName/:categoryName");
                });
                return;
              } else {
                if (Number(ship) > 0 || mk.unit > 0) {
                  // dispatch(updateTotal(sbTotal + (Number(ship) ? ship : 0)));
                  dispatch(priceInfo());
                  navigate("/checkout");
                } else {
                  alert("Select Shipping Option");
                  return;
                }
              }
            }}
            className="w-full p-3 mt-5 text-sm font-semibold text-white capitalize transition-colors duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary shadow-gray-300"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
