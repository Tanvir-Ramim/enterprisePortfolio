import { useContext, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { IoMdMenu } from "react-icons/io";
import { Link } from "react-router-dom";
import { BanProvider } from "../../context/BannerProvider";
import { BiCategory } from "react-icons/bi";
const CategoryDrawer = ({ isOpen, setIsOpen, windowWidth }) => {
  const { sidebar } = useContext(BanProvider);
  const navigationDrawerRef = useRef();

  useEffect(() => {
    let closeDrawer = (e) => {
      if (!navigationDrawerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeDrawer);
    return () => document.removeEventListener("mousedown", closeDrawer);
  }, [setIsOpen]);

  return (
    <div
      onMouseOver={() => {
        setIsOpen(true);
      }}
      onMouseLeave={() => {
        setIsOpen(false);
      }}
      ref={navigationDrawerRef}
      className={`${
        windowWidth > 1536 ? "block" : "hidden"
      } fixed left-0 top-0 h-screen  ${
        isOpen ? "w-96 " : "w-14"
      } duration-300 bg-primary text-black border-r-[1px] shadow-lg py-2 z-30`}
    >
      {/* ALL CATEGORY */}
      <div className="px-2">
        <div className="flex items-center gap-2 py-2 pl-2 text-white rounded-full bg-primary">
          <div className="text-white rounded-full">
            <IoMdMenu className="w-6 h-6 " />
          </div>
          <p
            className={`font-medium w-0 whitespace-nowrap ${
              isOpen ? "block" : "hidden"
            }`}
          >
            Brands and categories
          </p>
        </div>
      </div>
      <nav className="flex flex-col gap-3 mt-3 ">
        {sidebar?.slice(0, 10).map((category, idx) => (
          <div
            key={idx}
            className="relative flex items-center justify-between h-10 gap-2 px-2 text-black cursor-pointer group/item "
          >
            <div className="flex items-center gap-5 pl-3 overflow-hidden text-black">
              <div className="text-white ">
                <BiCategory />
              </div>
              <p
                className={`font-medium text-white whitespace-nowrap hover:font-bold duration-300 ${
                  isOpen ? "block" : "hidden"
                }`}
              >
                {category?.brandName?.length > 25
                  ? category?.brandName?.slice(0, 25) + "..."
                  : category?.brandName}
              </p>
            </div>
            <p className={`${isOpen ? "block text-white" : "hidden"} pr-2`}>
              {category?.categoryList?.length > 0 && ">"}
            </p>

            {category?.categoryList?.length > 0 && (
              <div className="bg-white shadow-lg absolute translate-x-[370px] top-0 h-0  group-hover/item:h-fit z-10 transition-all ease-in-out duration-300 hidden group-hover/item:block text-sm rounded-lg">
                <div className="p-3 space-y-2">
                  {category?.categoryList?.map((subCat, i) => (
                    <div
                      key={i}
                      className="relative flex justify-between gap-5 group"
                    >
                      <Link
                        to={`/shop/${category?.brandName}/${subCat?.categoryName}`}
                        className="p-2 duration-300 hover:text-primary"
                      >
                        {subCat?.categoryName}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>
      {sidebar?.length > 10 && (
        <div
          className={`bg-primary hover:bg-btnPrimary text-white text-sm font-semibold mt-5 text-center duration-300 ${
            isOpen ? "py-2 rounded-full mx-2" : "p-2"
          }`}
        >
          <Link to="/categories">View more</Link>
        </div>
      )}
    </div>
  );
};

CategoryDrawer.propTypes = {
  isOpen: PropTypes.bool,
  setIsOpen: PropTypes.func,
  windowWidth: PropTypes.number,
};

export default CategoryDrawer;
