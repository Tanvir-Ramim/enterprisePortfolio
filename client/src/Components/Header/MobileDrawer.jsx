import PropTypes from "prop-types";
import { useContext, useEffect, useRef, useState } from "react";
import { navMenus } from "../../Constants";
import { Link } from "react-router-dom";
import { BanProvider } from "../../context/BannerProvider";

const MobileDrawer = ({ showDrawer, setShowDrawer }) => {
  const [toggleTab, setToggleTabs] = useState(1);
  const { sidebar } = useContext(BanProvider);
  const ref = useRef();

  useEffect(() => {
    let closeDrawer = (e) => {
      if (!ref.current.contains(e.target)) {
        setShowDrawer(false);
      }
    };
    document.addEventListener("mousedown", closeDrawer);
    return () => document.removeEventListener("mousedown", closeDrawer);
  }, [setShowDrawer]);

  return (
    <div>
      <div ref={ref}>
        {showDrawer && (
          <div
            className={`${
              showDrawer ? "opacity-100 xl:w-auto lg:w-1/2 w-3/4" : "opacity-0 w-0"
            } bg-gray-50 h-screen fixed left-0 top-0 duration-500 transition-all z-30 overflow-y-auto`}
          >
            {/* tabs */}
            <div className="flex p-0 overflow-hidden text-sm font-medium text-gray-500 uppercase w-full">
              <p
                onClick={() => setToggleTabs(1)}
                className={`text-center py-4 bg-gray-100 text-xs md:text-base cursor-pointer relative overflow-hidden font-bold w-1/2 ${
                  toggleTab === 1
                    ? "bg-gray-300 border-b-[2px] border-primary text-black transition-colors duration-500"
                    : " before:absolute before:bg-primary before:w-[2px] before:h-[2px] before:bottom-0 before:-right-1  before:hover:w-full before:transition-all before:duration-500 "
                }`}
              >
                Menu
              </p>
              <p
                onClick={() => setToggleTabs(2)}
                className={` text-center py-4 bg-gray-100 text-xs md:text-base cursor-pointer relative overflow-hidden font-bold w-1/2 ${
                  toggleTab === 2
                    ? "bg-gray-300 border-b-[2px] border-primary text-black transition-colors duration-500"
                    : "before:absolute before:bg-primary before:w-[2px] before:h-[2px] before:bottom-0 before:-left-1 before:hover:w-full before:transition-all before:duration-500 "
                }`}
              >
                Categories
              </p>
            </div>

            {/* tab content */}
            <div>
              <div
                className={`list-none gap-5 text-sm font-semibold uppercase   ${
                  toggleTab === 1 ? " flex flex-col justify-start" : "hidden"
                }`}
              >
                <div className="flex flex-col gap-1">
                  {navMenus.map((singleMenu, index) => (
                    <Link
                      onClick={() => setShowDrawer(false)}
                      to={singleMenu.link}
                      className="px-4 py-3 duration-300 border-b border-gray-300 hover:text-primary"
                      key={index}
                    >
                      {singleMenu.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div
                className={`gap-5 text-sm font-semibold uppercase ${
                  toggleTab === 2 ? " flex flex-col" : "hidden"
                }`}
              >
                <div className="flex flex-col gap-1">
                  {sidebar?.map((brand, index) => (
                    <div onClick={() => setShowDrawer(false)} key={index}>
                      <div>
                        {brand?.categoryList?.map((category) => (
                          <Link
                            to={`/shop/${brand?.brandName}/${category?.categoryName}`}
                            key={category?._id}
                            className="px-4 py-3 duration-300 border-b border-gray-300 hover:text-primary flex flex-col"
                          >
                            {category?.categoryName}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

MobileDrawer.propTypes = {
  // optionalArray: PropTypes.array,
  // optionalBigInt: PropTypes.bigint,
  showDrawer: PropTypes.bool,
  setShowDrawer: PropTypes.func,
  // setIsOpen: PropTypes.func,
  // optionalNumber: PropTypes.number,
  // optionalObject: PropTypes.object,
  // optionalString: PropTypes.string,
  // optionalSymbol: PropTypes.symbol,
};

export default MobileDrawer;
