import PropTypes from "prop-types";
import { memo, useContext, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { Link, NavLink } from "react-router-dom";
import filterIcon from "../../assets/icons/edit.png";
import { BanProvider } from "../../context/BannerProvider";
import { IoIosArrowForward } from "react-icons/io";

const CategoriesAndFilters = memo(function CategoriesAndFilters({
  closeSidebar,
  maxMin,
  rend,
  brands,
  products,
}) {
  const { sidebar } = useContext(BanProvider);
  const [openFilters, setOpenFilters] = useState(false);
  const [priceRange, setRange] = useState(maxMin?.min);

  return (
    <div className="w-full space-y-5">
      <div>
        {/* categories */}
        <h3 className="p-2 text-lg font-semibold uppercase text-primary border-b">
          categories
        </h3>
        <ul className="h-[500px] overflow-auto pt-4">
          {sidebar?.map((category, i) => {
            return (
              <div
                key={i}
                onClick={() => {
                  closeSidebar();
                }}
              >
                {/* {category?.categoryList?.map((cat, i) => (
                  <div
                    onClick={() => {
                      setRange(0), rend(0);
                    }}
                    key={i}
                    className="flex justify-between items-center px-5   "
                  >
                    <NavLink
                      to={`/shop/${category?.brandName}/${cat?.categoryName}`}
                      state={{ data: "koi" }}
                      className={({ isActive }) =>
                        isActive
                          ? "bg-primary p-3 text-white flex flex-col mb-1 capitalize rounded-md font-bold ti5"
                          : "p-3 transition-colors duration-200 cursor-pointer hover:bg-primary hover:text-white flex flex-col mb-1 border-b capitalize rounded-md font-semibold "
                      }
                    >
                      {cat?.categoryName}
                    </NavLink>
                    <IoIosArrowForward />
                  </div>
                ))} */}
                {category?.categoryList?.map((cat, i) => (
                  <NavLink
                    to={`/shop/${category?.brandName}/${cat?.categoryName}`}
                    state={{ data: "koi" }}
                    key={i}
                    className={({ isActive }) =>
                      isActive
                        ? "bg-primary p-3 text-white flex justify-between items-center px-5 mb-1 capitalize rounded-md font-bold "
                        : "p-3 transition-colors duration-200 cursor-pointer hover:bg-primary hover:text-white text-primary flex justify-between items-center px-5 mb-1 border-b capitalize rounded-md font-semibold bg-slate-100"
                    }
                    onClick={() => {
                      setRange(0);
                      rend(0);
                      closeSidebar();
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span>{cat?.categoryName}</span>
                    </div>
                    <IoIosArrowForward />
                  </NavLink>
                ))}
              </div>
            );
          })}
        </ul>
      </div>
      <hr />
      {/* filters */}
      <div className="space-y-2">
        <div>
          <div
            onClick={() => setOpenFilters(!openFilters)}
            className="flex items-center justify-between gap-2 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <img src={filterIcon} alt="filter-icon" className="w-5 h-5" />
              <p>Filter by brands</p>
            </div>
            <MdKeyboardArrowDown
              className={`${
                openFilters ? "rotate-180" : ""
              } transition-all duration-500 cursor-pointer w-7 h-7 bg-gray-100 p-1 rounded-full`}
            />
          </div>
          <div
            className={`bg-gray-50 transition-all duration-500 overflow-auto shadow-lg ${
              openFilters ? "h-48" : "h-0"
            }`}
          >
            <div className="space-y-3">
              {brands?.map(
                (brand, i) =>
                  brand?.totalProduct > 0 && (
                    <NavLink
                      to={`/shop/${brand?.brandName}/*`}
                      state={{ data: "koi" }}
                      key={i}
                      onClick={() => {
                        closeSidebar();
                      }}
                      className={({ isActive }) =>
                        isActive
                          ? "flex items-center gap-1 p-2 duration-300 cursor-pointer bg-primary text-white"
                          : "flex items-center gap-1 p-2 duration-300 cursor-pointer hover:bg-primary group text-gray-500"
                      }
                    >
                      <img
                        src={brand?.brandImage?.secure_url}
                        alt={brand?.brandName}
                        className="w-20 h-11"
                      />
                      <p className="p-2 text-sm font-semibold uppercase group-hover:text-white">
                        {brand?.brandName} <span>({brand?.totalProduct})</span>
                      </p>
                    </NavLink>
                  )
              )}
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <h3 className="p-2 text-lg font-semibold uppercase">
            filter by price
          </h3>
          <div>
            <input
              type="range"
              min={maxMin?.min}
              max={maxMin?.max}
              value={priceRange > maxMin?.max ? maxMin?.max : priceRange}
              onChange={(e) => {
                setRange(e.target.value);
                rend(e.target.value);
              }}
              className="w-full appearance-none bg-primary h-[3px] rounded-full cursor-pointer"
            />
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-3">
                <p className="font-semibold text-gray-600">Price:</p>
                <p className="flex items-center gap-1 text-sm font-semibold ">
                  Tk.
                  {priceRange > 0 ? priceRange : maxMin?.min}
                </p>{" "}
                -
                <p className="flex items-center gap-1 text-sm font-semibold">
                  Tk.{maxMin?.max}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />

      {/* products */}
      <div>
        <h3 className="p-2 text-lg font-semibold uppercase">products</h3>
        <div className="flex flex-col justify-start mt-5 space-y-10">
          <div className="flex flex-col justify-start space-y-10">
            {products?.length > 0 ? (
              products
                ?.filter((item) => item.saleCount >= 5)
                .slice(0, 3)
                .map((top, i) => (
                  <div key={i}>
                    <Link
                      to={`/product-details/${top?.brandName}/${top?.categoryName}/${top?.productName}`}
                      className="flex gap-2 border-b-[1px] pb-4 "
                    >
                      <img
                        src={top?.productImage}
                        alt="product image"
                        className="w-20 h-20"
                      />
                      <div>
                        <h6 className="text-lg font-semibold">
                          {top?.productName}
                        </h6>
                        <p className="flex items-center gap-1 font-semibold text-primary">
                          Tk. {top?.price}
                        </p>
                      </div>
                    </Link>
                  </div>
                ))
            ) : (
              <p className="font-bold text-center text-red-600 uppercase">
                No product to show
              </p>
            )}
          </div>
          <hr />
        </div>
      </div>
    </div>
  );
});
CategoriesAndFilters.propTypes = {
  closeSidebar: PropTypes.func,
  rend: PropTypes.func,
  setMaxMin: PropTypes.func,
  maxMin: PropTypes.object,
  brands: PropTypes.array,
  products: PropTypes.array,
};
export default CategoriesAndFilters;
