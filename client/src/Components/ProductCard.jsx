import PropTypes from "prop-types";
import { IoShuffleOutline, IoSearchOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { IoIosHeartEmpty } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart, addToWish, addToCompare } from "../Redux/reduxSlice";
import { memo } from "react";

const ProductCard = memo(function ProductCard({ product, grid3 }) {
  const dispatch = useDispatch();
  // console.log(product)
  let navigate = useNavigate();

  return (
    <div
      // onClick={() =>
      //   navigate(
      //     `/product-details/${product?.brandName}/${product?.categoryName}/${product?.productName}`
      //   )
      // }
      className={`relative p-3 overflow-hidden bg-white rounded-md shadow-lg group hover:border-[1px] hover:border-primary  duration-300 border-[1px] border-white cursor-pointer h-[28rem]
         ${grid3 ? " lg:h-[36rem]" : " lg:h-[32rem]"}
      `}
    >
      {/* <Link
        key={product?._id}
        to={`/product-details/${product?.brandName}/${product?.categoryName}/${product?.productName}`}
      > */}
      <div
        className={`overflow-hidden ${
          grid3 ? "h-80" : "h-44 lg:h-60"
        } rounded-md`}
      >
        <img
          src={product?.productImage}
          alt={product?.productName}
          className="duration-300 rounded-md group-hover:scale-110 h-full w-full md:px-[35px] px-2  py-3"
        />
      </div>
      {/* </Link> */}
      <div className="space-y- sm:space-y-5">
        <div className="space-y-1 sm:space-y-3 h-[9rem]">
          <div>
            <h6 className="text-sm font-normal text-primary lg:text-lg line-clamp-1 pt-2">
              {product?.productName}
            </h6>
            <p className="text-sm font-extralight  text-primary pt-1">
              {product?.brandName}
            </p>
          </div>

          <p className="text-sm font-semibold text-red-600 ">
            {product?.stock > 0 ? (
              <span className="flex items-center gap-2 text-sm font-semibold text-[#676767]">
                <FaCheck className="w-4 h-4 text-primary" />
                In stock
              </span>
            ) : (
              "Out of stock"
            )}
          </p>

          {/* regular price */}
          {!product?.isProductCoupon && !product?.isProductOccasion && (
            <div className="flex items-center gap-1">
              <p
                className={`lg:text-sm text-xs font-semibold text-gray-500 ${
                  product?.discount > 0 && "line-through"
                }`}
              >
                Tk. {product?.price + product?.discount}.00
              </p>

              {product?.discount > 0 && (
                <p className="text-xs font-semibold lg:text-sm text-primary">
                  Tk. {product?.price}.00
                </p>
              )}
            </div>
          )}

          {/* coupon offer */}
          {product?.isProductCoupon && (
            <div className="flex items-center gap-1">
              <p className="text-xs font-semibold lg:text-sm text-primary">
                Tk. {product?.price + product?.discount}.00
              </p>
            </div>
          )}

          {/* occasion offer */}
          {product?.isProductOccasion && (
            <>
              <div className="flex items-center gap-1">
                <p
                  className={`lg:text-sm text-xs font-semibold text-gray-500 ${
                    product?.isProductOccasion && "line-through"
                  }`}
                >
                  Tk. {product?.price + product?.discount}.00
                </p>
              </div>
              <p className="font-medium text-sm lg:text-base xl:text-base text-pink-700 capitalize">
                {product?.productOccasionally?.occasionName} offer{" "}
                <span className="text-xs font-semibold lg:text-sm text-primary">
                  Tk.{product?.productOccasionally?.offerPrice}
                </span>
              </p>
            </>
          )}
        </div>

        <div>
          <p className="mt-2 text-xs lg:text-sm text-[#484848] pb-5">
            <span className="text-base font-medium text-[#323232] lowercase">
              SKU:{" "}
            </span>
            {product?.SKU}
          </p>
          <button
            onClick={() =>
              dispatch(
                addToCart({
                  item: product,
                  quantity: 1,
                  isCouponApplied: false,
                })
              )
            }
            title={product?.stock === 0 ? "Out of stock" : "In Stock"}
            disabled={product?.stock === 0}
            className={`w-full py-2 text-sm text-white duration-300 rounded-md hover:bg-btnPrimary bg-primary disabled:bg-btnPrimary/55 disabled:cursor-not-allowed`}
          >
            Add to cart
          </button>
        </div>
      </div>

      {/* discount tag*/}
      {product?.discount > 0 &&
        !product?.isProductCoupon &&
        !product?.isProductOccasion && (
          <div>
            <div className="absolute top-0 left-0 px-3 py-1 rounded-br-lg bg-primary">
              <p className="text-xs font-semibold text-white lg:text-sm">
                -{product?.discount}Tk.
              </p>
            </div>
          </div>
        )}
      {/* coupon tag*/}
      {product?.isProductCoupon && (
        <div>
          <div className="absolute top-0 left-0 px-3 py-1 rounded-br-lg bg-primary">
            <p className="text-xs font-semibold text-white lg:text-sm">
              Apply coupon
            </p>
          </div>
        </div>
      )}
      {/* festive tag*/}
      {product?.isProductOccasion > 0 && (
        <div>
          <div className="absolute top-0 left-0 px-3 py-1 rounded-br-lg bg-primary">
            <p className="text-xs font-semibold text-white lg:text-sm">
              {product?.productOccasionally?.occasionName} offer
            </p>
          </div>
        </div>
      )}

      {/* show icons on group hover */}
      <div className="absolute top-0 right-0 w-full h-[60%] transition-all duration-300 opacity-100 cursor-pointer lg:-right-28 sm:group-hover:right-0 lg:group-hover:opacity-100 ">
        <div className="absolute right-0 flex flex-col gap-2 rounded-bl-md sm:gap-4 shadow-lg backdrop-blur-md p-2">
          <div
            onClick={() =>
              dispatch(
                addToCompare({
                  _id: product?._id,
                  categoryName: product?.categoryName,
                  productName: product?.productName,
                })
              )
            }
            className="relative group/item hover:bg-primary hover:text-white duration-300 hover:rounded-md p-1"
          >
            <IoShuffleOutline className="w-6 h-6" />
            <p className="absolute -top-1 invisible px-4 py-2 text-xs text-white group/edit bg-slate-800 sm:group-hover/item:visible -left-[6rem] after:absolute after:bg-slate-800 after:w-2 after:h-2 after:-right-1 after:top-3 after:rotate-45">
              Compare
            </p>
          </div>
          <div className="relative group/item hover:bg-primary hover:text-white duration-300 hover:rounded-md p-1">
            <Link
              key={product?._id}
              to={`/product-details/${product?.brandName}/${product?.categoryName}/${product?.productName}`}
            >
              <IoSearchOutline className="w-6 h-6" />
              <p className="absolute -top-1 invisible px-4 py-2 text-xs text-white group/edit bg-slate-800 sm:group-hover/item:visible -left-[4.1rem] after:absolute after:bg-slate-800 after:w-2 after:h-2 after:-right-1 after:top-3 after:rotate-45">
                View
              </p>
            </Link>
          </div>

          <div
            onClick={() => dispatch(addToWish(product))}
            className="relative group/item hover:b-pr hover:bg-primary hover:text-white duration-300 hover:rounded-md p-1"
          >
            <Link to={product?.stock > 0 && "/wishlist"} key={product?._id}>
              <IoIosHeartEmpty className="w-6 h-6" />
              <p className="absolute invisible px-4 py-2 text-xs text-white -left-[7.8rem] -top-1 group/edit bg-slate-800 sm:group-hover/item:visible after:absolute after:bg-slate-800 after:w-2 after:h-2 after:-right-1 after:top-3 after:rotate-45">
                Add to wishlist
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
});
ProductCard.propTypes = {
  product: PropTypes.object,
  grid3: PropTypes.bool,
};
export default ProductCard;
