import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Api from "../../Axios/api";

const ShopByBrandsComp = () => {
  const [brands, setBrands] = useState([]);
  // get brands
  const getBrand = async () => {
    try {
      const res = await Api.get("/brand/optimize");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getBrand();
  }, []);

  return (
    <div className="mt-5">
      {/* BRANDS DATA CONTAINER */}
      <div className="grid grid-cols-2 gap-5 mx-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {brands?.map((brand, index) => (
          <div
            key={index}
            className="rounded-md shadow-lg sm:h-40 h-30 bg-white"
          >
            <Link to={`/shop/${brand?.brandName}/*`}>
              <img
                src={brand?.brandImage?.secure_url}
                alt={brand?.brandName}
                className="w-full h-full rounded-lg object-contain"
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopByBrandsComp;
