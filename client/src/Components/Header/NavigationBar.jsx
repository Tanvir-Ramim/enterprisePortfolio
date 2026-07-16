import { Link, useLocation, useNavigate } from "react-router-dom";
import MainSearch from "../../Shared/Search/MainSearch";
import { IoMdMenu } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { IoShuffleOutline, IoLogOutOutline } from "react-icons/io5";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { IoIosHeartEmpty } from "react-icons/io";
import { navMenus } from "../../Constants";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

import { useSelector, useDispatch } from "react-redux";

import CartDrawer from "../Drawer/CartDrawer";
import LoginAndAccountDrawer from "../Drawer/LoginAndAccountDrawer";
import { memo, useEffect, useState } from "react";
import { setUser, subTotal } from "../../Redux/reduxSlice";
const NavigationBar = memo(function NavigationBar({
  setIsOpen,
  isAccountAndLoginOpen,
  setIsAccountAndLoginOpen,
  isCartOpen,
  setIsCartOpen,
}) {
  const dispatch = useDispatch();
  const [hoveredNavItem, setHoveredNavItem] = useState(null);
  const [activeNavItem, setActiveNavItem] = useState(null);

  const cartProduct = useSelector((state) => state.reduxSlice.product);
  const wishlist = useSelector((state) => state.reduxSlice.wishlist);
  const compare = useSelector((state) => state.reduxSlice.compare);
  const sbTotal = useSelector((state) => state.reduxSlice.subTotal);
  const user = useSelector((state) => state.reduxSlice.user);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // navigation animation
  const handleNavItemClick = (link) => {
    setActiveNavItem(link);
    setHoveredNavItem(null);
  };

  const handleNavItemHover = (link) => {
    setHoveredNavItem(link);
  };
  const handleNavItemMouseLeave = () => {
    setHoveredNavItem(null);
  };
  useEffect(() => {
    dispatch(subTotal(cartProduct));
  }, []);
  return (
    <div className="bg-primary">
      <div className="container p-3 mx-auto">
        <div className="justify-between hidden xl:flex">
          {/* START NAVIGATION */}
          <div className="flex items-center gap-5">
            {/* ALL CATEGORY BUTTON */}
            <button
              onClick={() => {
                setIsOpen(true);
                navigate("/categories");
              }}
              className="flex items-center gap-2 py-1 pl-1 pr-2 bg-white rounded-full"
            >
              <div className="p-2 text-white rounded-full bg-primary">
                <IoMdMenu className="w-5 h-5" />
              </div>
              <p className="font-medium text-primary">All Categories</p>
            </button>

            {/* MENUS */}
            <nav className="flex items-center justify-between">
              <ul className="flex items-center">
                {navMenus.slice(0, 5).map((menu, index) => (
                  <li
                    key={index}
                    onMouseMove={() => handleNavItemHover(menu.link)}
                    onMouseLeave={handleNavItemMouseLeave}
                    onClick={() => handleNavItemClick(menu.link)}
                    className="relative z-10 px-5 py-2"
                  >
                    {" "}
                    <Link
                      to={menu.link}
                      className={`relative z-10 font-medium  py-2 ${
                        hoveredNavItem === menu.link && "text-primary"
                      } ${
                        pathname.split("/")[1] === menu.link.split("/")[1]
                          ? "  text-primary z-20"
                          : "text-white hover:text-primary"
                      }`}
                    >
                      {menu.name}
                    </Link>
                    {hoveredNavItem === menu.link && (
                      <motion.span
                        layoutId="hover"
                        transition={{ type: "spring", duration: 0.4 }}
                        className="absolute inset-0 rounded-[10rem] bg-[#ecf4f9]"
                      ></motion.span>
                    )}{" "}
                    {pathname.split("/")[1] === menu.link.split("/")[1] && (
                      <motion.span
                        layoutId="active"
                        transition={{ type: "spring", duration: 0.5 }}
                        className="absolute inset-0 z-10 px-5 py-2 rounded-[10rem] bg-[#ecf4f9]"
                      ></motion.span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* END NAVIGATION */}
          <div className="flex gap-3 menu-container">
            <Link to="/compare" className="relative compare ">
              <div className="flex items-center justify-center w-12 h-12 gap-2 px-3 font-medium bg-white rounded-full ">
                <IoShuffleOutline className="w-6 h-6 text-primary" />
              </div>
              <span className="absolute flex items-center justify-center w-6 h-6 p-1 overflow-hidden bg-white rounded-full shadow-lg -top-2 -right-1">
                <span className="text-xs text-primary">
                  {compare?.length > 0 ? compare?.length : 0}
                </span>
              </span>
            </Link>

            <Link to="/wishlist" className="relative wishlist ">
              <div className="flex items-center justify-center w-12 h-12 gap-2 px-3 font-medium bg-white rounded-full ">
                <IoIosHeartEmpty className="w-6 h-6 text-primary" />
              </div>
              <span className="absolute flex items-center justify-center w-6 h-6 p-1 overflow-hidden bg-white rounded-full shadow-lg -top-2 -right-1">
                <span className="text-xs text-primary">
                  {wishlist?.length > 0 ? wishlist?.length : 0}
                </span>
              </span>
            </Link>

            <div
              onClick={() => {
                setIsCartOpen(true);
              }}
              className="relative flex items-center h-12 gap-2 p-1 pr-2 rounded-full cursor-pointer cart bg-primary"
            >
              <div className="flex items-center justify-center gap-2 px-2 py-2 font-medium bg-white rounded-full ">
                <HiOutlineShoppingCart className="w-6 h-6 text-primary" />
              </div>

              {/* <p className="text-xs font-semibold text-white duration-300 hover:text-gray-200 bg-">
                TK. {sbTotal}
              </p> */}
              <span className="absolute flex items-center justify-center w-6 h-6 p-1 overflow-hidden bg-white rounded-full shadow-lg -top-2 -right-1">
                <span className="text-xs text-primary">
                  {cartProduct?.length > 0 ? cartProduct?.length : 0}
                </span>
              </span>
            </div>
            {!user?.isVerified ? (
              <div
                onClick={() => {
                  setIsAccountAndLoginOpen(true);

                  dispatch(subTotal(cartProduct));
                }}
                className="flex items-center gap-2 px-3 py-2 font-medium bg-white rounded-full cursor-pointer login"
              >
                <span>
                  <FaRegUser className="w-5 h-5 text-primary" />
                </span>
                <p className="text-sm text-primary">Login/Register</p>
              </div>
            ) : (
              <div
                onClick={() => {
                  dispatch(setUser(null));
                  navigate("/");
                }}
                className="flex items-center gap-2 px-3 py-2 font-medium bg-white rounded-full cursor-pointer login"
              >
                <span>
                  <IoLogOutOutline className="w-5 h-5 text-primary" />
                </span>
                <p className="text-sm text-primary">Log out</p>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="block xl:hidden">
          <MainSearch />
        </div>
      </div>
      {/* Login and Account Drawer */}
      <div>
        <LoginAndAccountDrawer
          isAccountAndLoginOpen={isAccountAndLoginOpen}
          setIsAccountAndLoginOpen={setIsAccountAndLoginOpen}
        />
      </div>

      {/* CART Drawer */}
      <div>
        <CartDrawer isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </div>
  );
});

NavigationBar.propTypes = {
  setIsOpen: PropTypes.func,
  isAccountAndLoginOpen: PropTypes.bool,
  setIsAccountAndLoginOpen: PropTypes.func,
  isCartOpen: PropTypes.bool,
  setIsCartOpen: PropTypes.func,
};

export default NavigationBar;
