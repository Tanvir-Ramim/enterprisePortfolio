import { IoCloseCircleSharp } from "react-icons/io5";
import { MdMenu } from "react-icons/md";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { BiSolidGrid } from "react-icons/bi";
import ProductCard from "../../Components/ProductCard";
import { useEffect, useRef, useState } from "react";
import CategoriesAndFilters from "../../Components/Shop/CategoriesAndFilters";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import { useLocation, useParams } from "react-router-dom";
import Api from "../../Axios/api";

const Shop = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [brands, setBrands] = useState([]);
  const [limitProduct, setLimitProduct] = useState(10);
  const [maxMin, setMaxMin] = useState({ max: 1000, min: 200 });
  const [grid3, setGrid3] = useState(false);
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");
  const [min_price, setMin_price] = useState(0);
  const [priceRange, setRange] = useState(maxMin?.min);
  const { pathname } = useLocation();
  const { brandName, categoryName } = useParams();

  const location = useLocation().state?.data;

  const sidebarRef = useRef();
  useTitle("Shop");

  // get range price
  const rend = (pp) => {
    setMin_price(pp);
  };
  // get range price
  const getProducts = async () => {
    try {
      const res = await Api.get(
        `/sideBar/${brandName}/${categoryName}?page=1&limit=${limitProduct}&min_price=${min_price}&max_price=120000&orderby=${sort}`
      );

      setProducts(res.data.data.displaySideBarCategor);
      setMaxMin({ max: res.data.data.maxPrice, min: res.data.data.minPrice });
    } catch (error) {
      console.error(error);
    }
  };

  // get brands
  const getBrand = async () => {
    try {
      const res = await Api.get("/brand/optimize");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // close modal clicking outside
  const closeModalOnClick = (e) => {
    if (!sidebarRef?.current?.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  window.addEventListener("mousedown", closeModalOnClick);

  // when sidebar is open,stop document scrolling
  const openSidebar = () => {
    setIsSidebarOpen(true);
  };
  // when sidebar is close,set document scrolling to "auto"
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // "show more" button functionality
  const showMoreProduct = () => {
    setLimitProduct((prev) => (prev += 100));
  };

  // effect
  useEffect(() => {
    getProducts();
  }, [sort, limitProduct, brandName, categoryName, min_price, location]);

  useEffect(() => {
    getBrand();
  }, []);

  return (
    <div className="mt-5 xl:w-container mx-auto px-4 md:px-0">
      <div className="mx-3 lg:ml-24">
        <Breadcrumbs prevPath="" path={pathname} />
      </div>
      <div
        className={`flex flex-col xl:flex-row items-start  justify-center gap-6 mt-8 mx-1 sm:mx-6 relative ${
          isSidebarOpen &&
          "before:bg-black before:fixed before:top-0 before:w-[100vw] before:h-[100vh] before:bg-opacity-90 before:z-30"
        }`}
      >
        {/* small device category and filter menu bar */}
        <div className="xl:hidden">
          <div className="flex items-center gap-2">
            <MdMenu
              onClick={openSidebar}
              className="text-black cursor-pointer xl:hidden w-7 h-7"
            />
            <p className="text-sm font-semibold text-gray-500 uppercase">
              Show sidebar
            </p>
          </div>

          {/* price range slider */}
          <div className="w-[20rem]">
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
                <p className="flex items-center gap-1 text-sm font-semibold lg:text-base">
                  Tk.
                  {priceRange > 0 ? priceRange : maxMin?.min}
                </p>{" "}
                -
                <p className="flex items-center gap-1 text-sm font-semibold lg:text-base">
                  Tk.{maxMin?.max}
                </p>
              </div>
            </div>
          </div>
          <div
            ref={sidebarRef}
            className={`fixed bg-gray-100 h-screen top-0 left-0 overflow-y-auto z-30 transition-all duration-500 ${
              isSidebarOpen ? "md:w-[30rem] w-[20rem]" : "w-0"
            }`}
          >
            <div className="absolute right-2 top-2">
              <button
                onClick={closeSidebar}
                className="flex items-center gap-1 text-xs uppercase sm:text-base"
              >
                <span>
                  <IoCloseCircleSharp className="w-5 h-5 text-red-600" />
                </span>
              </button>
            </div>
            <div className="px-5 py-10 lg:w-[20%]">
              <CategoriesAndFilters
                setIsSidebarOpen={setIsSidebarOpen}
                closeSidebar={closeSidebar}
                maxMin={maxMin}
                rend={rend}
                brands={brands}
                products={products}
              />
            </div>
          </div>
        </div>

        {/*large device categories and filters */}
        <div className="hidden xl:block xl:w-[15%] 2xl:w-[20%]">
          <CategoriesAndFilters
            maxMin={maxMin}
            rend={rend}
            brands={brands}
            products={products}
          />
        </div>

        {/* showing products */}
        <div className={`space-y-5 2xl:w-[65%]`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <p>
                <span className="text-sm font-semibold">Show: </span>{" "}
                <span
                  onClick={() => setLimitProduct(10)}
                  className={`mr-1 cursor-pointer sm:text-base text-sm ${
                    limitProduct === 10 &&
                    "bg-primary text-white p-[2px] px-2 rounded-md"
                  }`}
                >
                  10
                </span>
                /{" "}
                <span
                  onClick={() => setLimitProduct(18)}
                  className={`mr-1 cursor-pointer sm:text-base text-sm ${
                    limitProduct === 18 &&
                    "bg-primary text-white p-[2px] px-2 rounded-md"
                  }`}
                >
                  18
                </span>
                /{" "}
                <span
                  onClick={() => setLimitProduct(24)}
                  className={`cursor-pointer sm:text-base text-sm ${
                    limitProduct === 24 &&
                    "bg-primary text-white p-[2px] px-2 rounded-md"
                  }`}
                >
                  24
                </span>
              </p>

              <div className="items-center hidden gap-2 lg:flex">
                <BiSolidGrid
                  onClick={() => setGrid3(true)}
                  className="cursor-pointer w-7 h-7"
                />
                <TfiLayoutGrid4Alt
                  onClick={() => setGrid3(false)}
                  className="w-[21px] h-[21px] cursor-pointer"
                />
              </div>
            </div>
            <select
              onChange={(e) => setSort(e.target.value)}
              className="p-[6px] text-sm rounded-md shadow-lg outline-none cursor-pointer sm:p-3 sm:w-auto w-44"
            >
              popularity/low_to_high/high_to_low/new_arrival/discount
              <option className="text-sm" value="popularity" defaultValue>
                Popular products
              </option>
              <option className="text-sm" value="high_to_low">
                Low to high
              </option>
              <option className="text-sm" value="low_to_high ">
                High to low
              </option>
              <option className="text-sm" value="new_arrival">
                New arrival
              </option>
              <option className="text-sm" value="discount">
                Offer
              </option>
            </select>
          </div>
          <div
            className={`grid grid-cols-2 gap-3 md:grid-cols-3 ${
              grid3
                ? "lg:grid-cols-2 xl:grid-cols-4"
                : "lg:grid-cols-3 xl:grid-cols-5"
            }`}
          >
            {products && products?.length > 0 ? (
              products?.map((product) => (
                <div key={product._id}>
                  <ProductCard product={product} grid3={grid3} />
                </div>
              ))
            ) : (
              <p className="text-red-600 font-semibold">No product to show</p>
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
      </div>
    </div>
  );
};

export default Shop;
