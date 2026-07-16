import { useEffect, useState } from "react";
import ProductCard from "../../Components/ProductCard";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import Api from "../../Axios/api";

const Promotions = () => {
  const [limitProduct, setLimitProduct] = useState(10);
  const [promo, setPromo] = useState([]);

  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  useTitle("Promotions");

  // show more functionality
  const showMoreProduct = () => {
    setLimitProduct((prev) => (prev += 50));
  };
  // get promo product

  const getPromo = async (offerName) => {
    try {
      const res = await Api.get(
        `product/promo?query=${offerName}&page=${1}&limit=${limitProduct}`
      );
      setPromo(res.data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleTagChange = (newTagName) => {
    const urlParams = new URLSearchParams(search);
    urlParams.delete("tag"); // Remove the existing 'tag' parameter

    const newUrl = `/promotions?tag=${newTagName}`;
    navigate(newUrl);
  };
  // effect

  useEffect(() => {
    const my = search?.split("=")[1]?.toLowerCase();
    getPromo(my);
  }, [limitProduct, search]);
  return (
    <div className="container mx-auto mt-5">
      <div className="mx-3 flex  gap-x-5">
        <Breadcrumbs prevPath="" path={pathname} />
      </div>
      <div className="space-x-2 mt-5 mx-3">
        <button
          onClick={() => {
            setLimitProduct(10);
            handleTagChange("coupon");
          }}
          className="sm:px-4 sm:py-2 py-1 px-3 rounded-md bg-[#B9D7EA] text-primary font-bold"
        >
          Coupon
        </button>
        <button
          onClick={() => {
            setLimitProduct(10);
            handleTagChange("festive");
          }}
          className="sm:px-4 sm:py-2 py-1 px-3 rounded-md bg-[#B9D7EA] text-primary font-bold"
        >
          Festive
        </button>
        <button
          onClick={() => {
            setLimitProduct(10);
            handleTagChange("regular");
          }}
          className="sm:px-4 sm:py-2 py-1 px-3 rounded-md bg-[#B9D7EA] text-primary font-bold"
        >
          Regular
        </button>
      </div>
      <div className="mt-5">
        {promo?.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {promo?.map((product) => (
              <div key={product?._id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between p-8 mx-3 rounded-md shadow-lg lg:items-center lg:flex-row bg-btnPrimary gap-y-5">
            <div>
              <h3 className="text-2xl font-semibold text-white">Sorry !</h3>
              <p className="text-xs text-white lg:text-base">
                No promotional offers available currently
              </p>
            </div>
            <Link
              to="/shop"
              className="flex flex-col items-center p-5 rounded-md bg-[#274467]"
            >
              <HiOutlineShoppingCart className="w-10 h-10 text-white" />
              <p className="font-semibold text-white">Shop page</p>
            </Link>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={showMoreProduct}
          className="py-3 mt-5 font-semibold text-center text-white duration-300 rounded-md shadow-lg hover:bg-btnPrimary bg-primary px-9"
        >
          Show more
        </button>
      </div>
    </div>
  );
};

export default Promotions;
