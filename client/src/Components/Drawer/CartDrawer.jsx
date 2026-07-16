import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Icon } from "@iconify/react";
import { useSelector, useDispatch } from "react-redux";
import { IoMdClose } from "react-icons/io";
import { Link } from "react-router-dom";
import { IoCloseCircleSharp } from "react-icons/io5";
import { deleteCart, subTotal } from "../../Redux/reduxSlice";
const CartDrawer = ({ isCartOpen, setIsCartOpen }) => {
  const cartDrawerRef = useRef();
  const [rend, setrend] = useState(0);
  const dispatch = useDispatch();
  const cartProduct = useSelector((state) => state.reduxSlice.product);
  const sbTotal = useSelector((state) => state.reduxSlice.subTotal);

  useEffect(() => {
    let closeDrawer = (e) => {
      if (!cartDrawerRef.current.contains(e.target)) {
        setIsCartOpen(false);
      }
    };
    document.addEventListener("mousedown", closeDrawer);
    return () => document.removeEventListener("mousedown", closeDrawer);
  }, [setIsCartOpen]);
  useEffect(() => {
    dispatch(subTotal(cartProduct));
    setrend(0);
  }, [rend > 0, cartProduct?.length]);

  return (
    <div
      ref={cartDrawerRef}
      className={`fixed right-0 top-0 h-screen ${
        isCartOpen ? "lg:w-96 w-80 translate-x-0" : "w-0 translate-x-20"
      } duration-300 bg-white text-black shadow-lg p-4 z-30`}
    >
      {/* MODAL HEADER */}
      <div className="flex items-center justify-between header ">
        <h1 className="text-xl font-semibold">Shopping Cart</h1>
        <button
          className="flex items-center gap-1 p-2"
          onClick={() => {
            setIsCartOpen(false);
          }}
        >
          <span>
            <IoMdClose />
          </span>
          <span>Close</span>
        </button>
      </div>
      <hr></hr>
      {/*cart  ##################################** */}
      <div>
        {cartProduct?.length > 0 ? (
          <div className="overflow-auto h-[40rem]">
            {cartProduct?.map((product, idx) => (
              <div key={idx} className="relative mt-3 bg-gray-50">
                <IoCloseCircleSharp
                  onClick={() => {
                    dispatch(deleteCart(product)), setrend(1);
                  }}
                  className="w-5 h-5 mx-auto text-center text-red-600 cursor-pointer absolute top-0 right-0"
                />
                <div
                  className={`duration-300  grid grid-cols-5  gap-4 items-center`}
                >
                  <div className="col-span-2">
                    <img
                      src={product?.item?.productImage}
                      alt="product image"
                      className="object-cover object-center w-[220px] h-[80px]  border-[1px] mt-4"
                    />
                  </div>
                  <div className="mt-3 col-span-3">
                    <p className="text-sm">
                      <span className="font-semibold">Name: </span>
                      {product?.item?.productName}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Category: </span>
                      {product?.item?.categoryName}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Quantity: </span>
                      {product?.quantity}
                    </p>
                    <div>
                      <div>
                        {product?.item?.isProductOccasion && (
                          <div className="flex gap-2 items-end">
                            <p className="text-sm">
                              <span>Tk.</span>{" "}
                              {product?.item?.productOccasionally?.offerPrice}{" "}
                              <span className="text-primary ">
                                (
                                {
                                  product?.item?.productOccasionally
                                    ?.occasionName
                                }
                                )
                              </span>
                            </p>
                            <p className="text-xs line-through">
                              <span>Tk.</span> {product?.item?.price}
                            </p>
                          </div>
                        )}

                        {product?.item?.isProductCoupon && (
                          <div className="flex gap-2 items-end">
                            <p className="text-sm">
                              {product?.isCouponApplied ? (
                                <span className="text-primary">
                                  Coupon applied
                                </span>
                              ) : (
                                <span className="text-primary">
                                  Coupon discount available
                                </span>
                              )}
                            </p>
                            <p className="text-xs">
                              <span>Tk.</span> {product?.item?.price}
                            </p>
                          </div>
                        )}

                        {product?.item?.discount > 0 &&
                          !product?.item?.isProductCoupon &&
                          !product?.item?.isProductOccasion && (
                            <div className="flex gap-2 items-end">
                              <p className="text-sm">
                                <span>Tk.</span>
                                {product?.item?.price}
                              </p>
                              <p className="text-xs line-through">
                                <span>Tk.</span>{" "}
                                {product?.item?.discount + product?.item?.price}
                              </p>
                            </div>
                          )}
                      </div>

                      {product?.discount === 0 &&
                        !product?.item?.isProductCoupon &&
                        !product?.item?.isProductOccasion && (
                          <p className="text-sm">
                            <span>Tk.</span>
                            {product?.item?.price}
                          </p>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-5 pt-12 modal-content">
            <Icon className="text-gray-300 w-28 h-28" icon="mdi:cart-remove" />
            <div className="space-y-5 text-center">
              <p className="mb-5">No products in the cart</p>
              <Link
                className="px-3 py-2 text-white rounded-md bg-btnPrimary"
                to="/shop/:brandName/:categoryName"
                onClick={() => setIsCartOpen(false)}
              >
                Return To Shop
              </Link>
            </div>
          </div>
        )}
      </div>
      {/*cart  ##################################** */}
      <div className="absolute left-0 w-full p-4 bottom-4">
        <hr />
        <div className="flex items-center justify-between mt-5">
          <h3 className="text-sm font-semibold text-gray-700 uppercase sm:text-xl">
            Subtotal :
          </h3>
          <p className="flex items-center gap-1 text-sm font-semibold text-primary sm:text-lg">
            Tk.{sbTotal}
          </p>
        </div>
        <div className="flex flex-col gap-5 mt-7">
          <Link onClick={() => setIsCartOpen(false)} to="/cart">
            <button className="w-full p-3 text-sm font-semibold text-white uppercase transition-colors duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary">
              view cart
            </button>
          </Link>
          {/* <Link onClick={() => setIsCartOpen(false)} to="/checkout">
            <button className="w-full p-3 text-sm font-semibold text-white uppercase transition-colors duration-300 rounded-md shadow-lg bg-primary hover:bg-btnPrimary">
              checkout
            </button>
          </Link> */}
        </div>
      </div>
    </div>
  );
};

CartDrawer.propTypes = {
  // optionalArray: PropTypes.array,
  // optionalBigInt: PropTypes.bigint,
  // optionalBool: PropTypes.bool,
  isCartOpen: PropTypes.bool,
  setIsCartOpen: PropTypes.func,
  isOpen: PropTypes.bool,
  // optionalNumber: PropTypes.number,
  // optionalObject: PropTypes.object,
  // optionalString: PropTypes.string,
  // optionalSymbol: PropTypes.symbol,
};

export default CartDrawer;
