import { useEffect, useState } from "react";
import Api from "../../Axios/api";
import { Link } from "react-router-dom";

const Categories = () => {
  const [brands, setBrands] = useState([]);
  const [brandIndex, setBrandIndex] = useState(0);

  // get brands
  const getBrands = async () => {
    try {
      const res = await Api.get("/sideBar");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getBrands();
  }, []);
  return (
    <div className="container mx-auto mt-10 ">
      <h3 className="text-2xl font-semibold mx-6">Brands and categories</h3>
      <div className="flex flex-wrap gap-4 mt-4 mx-6">
        {brands?.map((brand, i) => (
          <div key={brand?._id} className="relative cursor-pointer sm:w-[13rem]">
            <div
              onMouseOver={() => setBrandIndex(i + 1)}
              className={`sm:py-3 py-1 text-white rounded-md group-hover:rounded-b-none px-9 ${
                brandIndex === i + 1
                  ? "bg-btnPrimary rounded-b-none"
                  : "bg-primary"
              }`}
            >
              <p className="text-center">{brand?.brandName}</p>
            </div>
            <div
              className={`${
                brandIndex === i + 1
                  ? "h-[10rem] overflow-auto border-[1px] visible opacity-100"
                  : "h-0 invisible opacity-0 overflow-auto"
              } bg-white duration-300 rounded-b-md shadow-lg absolute z-10 w-full`}
            >
              <div className="space-y-2 ">
                {brand?.categoryList?.length > 0 ? (
                  brand?.categoryList?.map((category, i) => (
                    <Link
                      to={`/shop/${brand?.brandName}/${category?.categoryName}`}
                      key={i}
                      className={`flex items-center justify-between w-full p-2 duration-300 hover:text-white hover:bg-gray-950 `}
                    >
                      <p className="px-3 text-sm">{category?.categoryName}</p>
                      <p className="text-sm flex">
                       <span className="sm:block hidden">Products</span>({category?.totalProduct})
                      </p>
                    </Link>
                  ))
                ) : (
                  <p className="p-3 text-sm font-semibold text-red-600">
                    There is no category in this brand
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
