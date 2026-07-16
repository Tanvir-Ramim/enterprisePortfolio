import { HiOutlineShoppingCart } from "react-icons/hi2";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoShuffleOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const FooterNav = () => {
  const cartProduct = useSelector((state) => state.reduxSlice.product);
  const wishlist = useSelector((state) => state.reduxSlice.wishlist);
  const compare = useSelector((state) => state.reduxSlice.compare);
  return (
    <div className="fixed bottom-0 z-10 w-full p-4 shadow-lg bg-gray-50 xl:hidden print:hidden">
      <div className="flex items-center justify-between">
        <Link to="/compare" className="relative">
          <div className="flex items-center justify-center w-10 h-10 gap-2 px-3 font-medium bg-white rounded-full shadow-lg">
            <IoShuffleOutline className="w-5 h-5" />
          </div>
          <span className="absolute flex items-center justify-center w-5 h-5 p-1 overflow-hidden rounded-full shadow-lg bg-primary -top-2 -right-1">
            <span className="text-xs text-white">
              {compare?.length > 0 ? compare.length : 0}
            </span>
          </span>
        </Link>

        <Link to="/wishlist" className="relative">
          <div className="flex items-center justify-center w-10 h-10 gap-2 px-3 font-medium bg-white rounded-full shadow-lg">
            <IoIosHeartEmpty className="w-5 h-5" />
          </div>
          <span className="absolute flex items-center justify-center w-5 h-5 p-1 overflow-hidden rounded-full shadow-lg bg-primary -top-2 -right-1">
            <span className="text-xs text-white">
              {wishlist?.length > 0 ? wishlist.length : 0}
            </span>
          </span>
        </Link>

        <Link to="/cart" className="relative">
          <div className="flex items-center justify-center w-10 h-10 gap-2 px-3 font-medium bg-white rounded-full shadow-lg">
            <HiOutlineShoppingCart className="w-5 h-5" />
          </div>
          <span className="absolute flex items-center justify-center w-5 h-5 p-1 overflow-hidden rounded-full shadow-lg bg-primary -top-2 -right-1">
            <span className="text-xs text-white">
              {cartProduct?.length > 0 ? cartProduct.length : 0}
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
};

export default FooterNav;
