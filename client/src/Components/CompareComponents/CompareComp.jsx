import { useState } from "react";
import ProductCard from "../ProductCard";
import EmptyCompare from "./EmptyCompare";
import { useDispatch, useSelector } from "react-redux";
import Api from "../../Axios/api";
import { deleteCompare } from "../../Redux/reduxSlice";

const CompareComp = () => {
  const [product, setProduct] = useState([]);
  const [firstProduct, setFirst] = useState({
    categoryName: "",
    productName: "",
  });
  const [secondProduct, setSecond] = useState({
    categoryName: "",
    productName: "",
  });
  const dispatch = useDispatch();
  const comList = useSelector((state) => state.reduxSlice.compare);

  //?###################################send compare ###
  const sendComapre = async () => {
    if (
      firstProduct?.categoryName === "" ||
      firstProduct?.categoryName === ""
    ) {
      alert("Choose Product Name");
      return;
    }
    try {
      const res = await Api.get(
        `/product/${firstProduct?.categoryName}/${secondProduct?.categoryName}/${firstProduct?.productName}/${secondProduct?.productName}`
      );

      console.log(res.data.data);
      setProduct(res.data.data);
    } catch (error) {
      alert(error.response.data.error);
      setFirst({
        categoryName: "",
        productName: "",
      });
      setSecond({
        categoryName: "",
        productName: "",
      });
    }
  };
  const compareProducts = product?.slice(0, 2);
  const productLength = comList.length;
  // array of options

  if (productLength < 1)
    return (
      <div>
        <EmptyCompare />
      </div>
    );
  //?#######################################useEffect ###
  //?#######################################log ####
  return (
    <div>
      <div className="flex justify-center items-center">
        <div className="left-content flex flex-col lg:flex-row items-center justify-center gap-3">
          <p className="font-medium text-nowrap">COMPARE PRODUCTS:</p>

          {/* SELECT ITEM 1st START */}
          <div className="max-w-sm mx-auto ">
            <select
              id="firstProduct"
              onChange={(e) => {
                const selectedValue = JSON.parse(e.target.value);
                setFirst({
                  categoryName: selectedValue.categoryName,
                  productName: selectedValue.productName,
                });
              }}
              className="bg-gray-50 text-gray-600 text-sm border border-gray-300 px-3 py-2  rounded-md outline-none"
            >
              <option selected>Choose 1st product</option>
              {comList?.map((option, index) => {
                return (
                  <option
                    key={index}
                    value={JSON.stringify({
                      categoryName: option?.categoryName,
                      productName: option?.productName,
                    })}
                  >
                    {option?.productName}
                  </option>
                );
                // Render nothing for even indices
              })}
            </select>
          </div>
          {/* SELECT ITEM  1st END */}

          <button
            onClick={sendComapre}
            disabled={secondProduct?.categoryName === "" ? true : false}
            className="bg-btnPrimary px-3 py-2 w-full text-white rounded-md hover:bg-primary duration-300 text-sm font-bold"
          >
            {firstProduct?.categoryName === "" &&
            secondProduct?.categoryName === ""
              ? "Choose 1st & 2nd Product"
              : firstProduct?.categoryName === ""
              ? "Choose 1st Product"
              : secondProduct?.categoryName === ""
              ? "Choose  2nd Product"
              : "Compare Now"}
          </button>
          {/* SELECT ITEM 2nd START */}
          <div className="max-w-sm mx-auto ">
            <select
              id="secondProduct"
              onChange={(e) => {
                const selectedValue = JSON.parse(e.target.value);
                setSecond({
                  categoryName: selectedValue.categoryName,
                  productName: selectedValue.productName,
                });
              }}
              className="bg-gray-50  text-gray-600 text-sm border border-gray-300 px-3 py-2 rounded-md outline-none"
            >
              <option selected>Choose 12nd product</option>
              {comList?.map((option, index) => {
                return (
                  <option
                    key={index}
                    value={JSON.stringify({
                      categoryName: option?.categoryName,
                      productName: option?.productName,
                    })}
                  >
                    {option?.productName}
                  </option>
                );
                // Render nothing for even indices
              })}
            </select>
          </div>
          {/* SELECT ITEM 2nd END */}
        </div>
      </div>
      <hr className="mt-3" />

      <div className="flex flex-wrap justify-center items-center gap-3 w-full mt-5">
        {comList?.map((com, i) => (
          <div className="flex items-center gap-2" key={i}>
            <p
              key={i}
              className="py-3 bg-primary rounded-md px-2 text-white font-semibold"
            >
              {com?.productName}
            </p>
            <span
              onClick={() => {
                dispatch(deleteCompare({ _id: com?._id }));
                alert("Deleted");
              }}
              className="text-red-600 font-bold text-sm cursor-pointer text-center"
            >
              X
            </span>
          </div>
        ))}
      </div>

      {/* Compare PRODUCTS */}
      <div className=" xl:w-1/2 mx-auto mt-5">
        <div className={`grid grid-cols-${compareProducts?.length || 2} gap-3`}>
          {/* Product Headers */}

          {compareProducts.map((product, index) => (
            <div key={index} className="col-span-1">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        {/* Features and Specifications */}
        <div
          className={`grid grid-cols-${
            compareProducts?.length || 2
          } gap-5 mt-4`}
        >
          {compareProducts?.map((product, index) => (
            <div key={index} className="border border-gray-300">
              <p className="text-xl p-3">Features</p>
              <ul>
                {product.features.map((feature, i) => (
                  <li
                    key={i}
                    className={`border-y border-gray-300 p-3 text-xs sm:text-base ${
                      i % 2 === 0 ? "bg-gray-100" : "bg-gray-200"
                    }`}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompareComp;
