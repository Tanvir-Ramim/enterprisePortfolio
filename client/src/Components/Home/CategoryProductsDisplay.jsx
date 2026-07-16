import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

import ProductCard from "../ProductCard";
import { useContext } from "react";
import { BanProvider } from "../../context/BannerProvider";

const CategoryProductsDisplay = () => {
  const { ad3, ad3Related } = useContext(BanProvider);

  return (
    <div className="container flex flex-col w-full gap-4 md:p-4 p-4 mx-auto md:mt-28 md:mb-10 mt-5 lg:flex-row px-4 md:px-0">
      {/* CATEGORY IMAGE */}
      <Link
        to={ad3?.link}
        className="lg:w-[25%] h-56 lg:h-auto rounded-md overflow-hidden relative lg:block hidden"
      >
        <div className="absolute right-[45%] top-10">
          <h3 className="text-lg font-bold text-white">{ad3?.tags[1]}</h3>
          <p className="text-gray-500">{ad3?.tags[0]}</p>
        </div>
        <img src={ad3?.url} alt="ad3" className="w-full h-full object-fit" />
      </Link>

      {/* CATEGORY PRODUCTS */}
      <div className="lg:w-[75%]">
        <div className="flex items-center justify-between header pb-5">
          <p className="lg:text-2xl text-xl font-medium text-primary capitalize">
            {ad3Related[0]?.categoryName}
          </p>
          <div>
            <Link
              to={`/shop/${ad3Related[0]?.brandName}/${ad3Related[0]?.categoryName}`}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white hover:text-primary duration-300 lg:py-3 lg:px-8 bg-primary hover:bg-[#EEF7FF] rounded-3xl"
            >
              More products <IoIosArrowForward />
            </Link>
          </div>
        </div>

        {/* PRODUCT DISPLAY GRID */}
        <div className="grid grid-cols-2 gap-2 mt-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
          {ad3Related?.map((product) => (
            <div key={product?._id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryProductsDisplay;
