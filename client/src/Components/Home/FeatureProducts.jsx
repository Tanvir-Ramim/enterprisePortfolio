import { Link } from "react-router-dom";
import ProductCard from "../ProductCard";
import { IoIosArrowForward } from "react-icons/io";
import { BanProvider } from "../../context/BannerProvider";
import { useContext } from "react";
const FeatureProducts = () => {
  const { feature } = useContext(BanProvider);
  // console.log(feature);

  return (
    <div className="container mx-auto md:mt-16 mt-8 px-4 md:px-0">
      <div className="mx-3 space-y-5">
        <div className="flex items-center justify-between pb-2">
          <h3 className="lg:text-2xl text-xl font-medium text-primary ">
            Feature Products
          </h3>{" "}
          <Link
            to="/promotions"
            className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white hover:text-primary duration-300 lg:py-3 lg:px-8 bg-primary hover:bg-[#EEF7FF] rounded-3xl"
          >
            More products <IoIosArrowForward />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2 lg:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {feature?.map((product) => {
            return (
              <div key={product?.id}>
                <ProductCard product={product} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeatureProducts;
