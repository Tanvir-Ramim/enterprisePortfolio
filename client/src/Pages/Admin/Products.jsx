import { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { FaHandPointLeft, FaHandPointRight } from "react-icons/fa";
import { BiReset } from "react-icons/bi";
import { Link, useNavigate, useParams } from "react-router-dom";
import Api from "../../Axios/api";
import toast from "react-hot-toast";

const Products = () => {
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState([]);
  const [brandIndex, setBrandIndex] = useState(0);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [pagi, setPagi] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sortBy, setSort] = useState("Sort By");
  const [arr, setArr] = useState([1]);

  const navigate = useNavigate();
  const { brandName, categoryName } = useParams();

  const newArr = Array.from(new Set(arr));

  // get products by brand and category name
  const getProducts = async (brand, category) => {
    try {
      const res = await Api.get(
        `/sideBar/${brand}/${category}?page=${page}&limit=${limit}&orderby=${sortBy}`
      );

      setProducts(res.data.data.displaySideBarCategor.reverse());
      setPagi(res.data.data.lib);
    } catch (error) {
      console.error(error);
    }
  };

  // get brands
  const getBrands = async () => {
    try {
      const res = await Api.get("/sideBar");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // selected products
  const selectedProducts = (e) => {
    const selectedValue = e.target.value;
    setSelectedProduct((prevSelected) => {
      if (prevSelected.includes(selectedValue)) {
        // If already selected, remove it
        return prevSelected.filter((item) => item !== selectedValue);
      } else {
        // If not selected, add it
        return [...prevSelected, selectedValue];
      }
    });
  };

  // delete single product
  const deleteProduct = async (brandName, categoryName, productName) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this product?"
      );
      if (!confirm) return;

      const res = await Api.delete(
        `/product/${brandName}/${categoryName}/${productName}`
      );
      if (res.status == 200) {
        const filt = products.filter(
          (product) => product.productName !== productName
        );
        setProducts(filt);
        toast.success("Product deleted successfully");
      }
      getProducts();
    } catch (error) {
      console.error(error);
    }
  };

  // delete selected products
  const deleteProducts = async () => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this product?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/product/delete-list`, {
        data: { idList: selectedProduct },
      });
      if (res.status === 200) {
        const filt = products.filter(
          (item) => !selectedProduct.includes(item._id)
        );
        setProducts(filt);
        setSelectedProduct([]);
        toast.success("Products deleted successfully");
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getProducts(brandName, categoryName);
  }, [brandName && categoryName, page, limit, sortBy]);

  useEffect(() => {
    getBrands();
  }, []);

  return (
    <div className="container mx-auto mt-10">
      <h3 className="text-2xl font-semibold">Your brands</h3>
      <div className="flex flex-wrap gap-4 mt-4">
        {brands?.map((brand, i) => (
          <div key={brand?._id} className="relative cursor-pointer w-[13rem]">
            <div
              onMouseOver={() => setBrandIndex(i + 1)}
              className={`py-3 text-white rounded-md group-hover:rounded-b-none hover: px-9 ${
                brandIndex === i + 1
                  ? "bg-gray-950 rounded-b-none"
                  : "bg-gray-800"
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
                    <div
                      onClick={() => {
                        getProducts(brand?.brandName, category?.categoryName);
                        setSelectedProduct([]);
                        // setCategory(category?.totalProduct);
                        setCategoryIndex(i + 1);
                        setArr([1]);
                        setPage(1);
                        navigate(
                          `/admin/products/${brand?.brandName}/${category?.categoryName}?orderby=${sortBy}&page=${page}&limit=${limit}`
                        );
                      }}
                      key={i}
                      className={`flex items-center justify-between w-full p-2 duration-300 hover:text-white hover:bg-gray-950 ${
                        categoryIndex === i + 1 ? "bg-gray-950 text-white" : ""
                      }`}
                    >
                      <p className="px-3 text-sm">{category?.categoryName}</p>
                      <p className="text-sm">
                        Products({category?.totalProduct})
                      </p>
                    </div>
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
      <div className="mt-48">
        {products && products.length > 0 && (
          <div className="relative h-auto py-3 bg-white rounded-md shadow-lg w-96">
            <div className="flex items-center justify-between p-4">
              <FaHandPointLeft
                onClick={() => {
                  setPage(pagi?.prevPage === null ? 1 : pagi?.prevPage);
                }}
                className="w-6 h-6 cursor-pointer"
              />
              <div className="space-y-3">
                {/* limit */}
                <div className="space-x-3">
                  <label htmlFor="limit" className="font-semibold">
                    Limit:
                  </label>
                  <select
                    name="limit"
                    defaultValue={limit}
                    className="outline-none border-[1px] rounded-md px-2"
                    onChange={(e) => setLimit(e.target.value)}
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              </div>

              <FaHandPointRight
                onClick={() => {
                  setPage(pagi?.nextPage);
                  if (!pagi?.hasNextPage) return;
                  setArr([...arr, pagi?.nextPage]);
                }}
                className="w-6 h-6 cursor-pointer"
              />
              <>
                <select
                  onChange={(e) => setSort(e.target.value)}
                  className="p-[6px] text-sm rounded-md shadow-lg outline-none cursor-pointer sm:p-3 sm:w-auto w-44"
                >
                  popularity/low_to_high/high_to_low/new_arrival/discount
                  <option className="text-sm" value="popularity" defaultValue>
                    Popular products
                  </option>
                  <option className="text-sm" value="low_to_high">
                    Low to high
                  </option>
                  <option className="text-sm" value="high_to_low">
                    High to low
                  </option>
                  <option className="text-sm" value="new_arrival">
                    New arrival
                  </option>
                  <option className="text-sm" value="discount">
                    Offer
                  </option>
                </select>
              </>
            </div>
            <div className="flex flex-wrap items-center gap-2 px-3">
              {newArr?.map((arr, i) => (
                <p
                  onClick={() => setPage(arr)}
                  key={i}
                  className={`px-4 py-2 font-semibold rounded-full shadow-lg cursor-pointer ${
                    page === i + 1 ? "bg-cyan-500 text-white" : "bg-gray-200"
                  }`}
                >
                  {arr}
                </p>
              ))}
            </div>
            <div
              onClick={() => {
                setPage(1);
                setLimit(10);
                // onChange("");
              }}
              className="flex justify-end pt-3 pr-3"
            >
              <BiReset className="w-6 h-6 text-gray-700 rounded-full shadow-lg cursor-pointer bg-cyan-400" />
            </div>
          </div>
        )}

        <div className="mt-5 w-full">
          {selectedProduct?.length > 0 && (
            <div>
              {selectedProduct.length > 0 && (
                <button
                  onClick={deleteProducts}
                  className="py-3 mb-3 font-medium text-white duration-300 bg-red-600 rounded-md hover:bg-red-800 px-9 "
                >
                  Delete {selectedProduct.length}{" "}
                  <span>{selectedProduct.length > 1 ? "items" : "item"}</span>
                </button>
              )}
            </div>
          )}
          {products && products.length > 0 ? (
            <div className="overflow-auto w-full">
              <p className="mt-5">Products: {products?.length}</p>
              <table className="w-full mt-2">
                <thead>
                  <tr className="border-[1px]">
                    <td className="p-4 border-r-[1px] text-center"></td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Action
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Product Image
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Product Name
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Category Name
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Price
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Offer Price
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      <span className="text-amber-600">Coupon</span> /{" "}
                      <span className="text-rose-600">Occasion</span>
                    </td>
                    <td className="p-4 border-r-[1px] text-center font-semibold">
                      Edit
                    </td>
                  </tr>
                </thead>
                <tbody className="border-[1px] border-b-0">
                  {products?.map((product) => (
                    <tr className="relative group" key={product?._id}>
                      <td className="border-r-[1px] border-b-[1px] text-center">
                        <input
                          type="checkbox"
                          name={product?._id}
                          value={product?._id}
                          checked={selectedProduct.includes(product?._id)}
                          onChange={selectedProducts}
                          className="w-5 h-5 cursor-pointer"
                        />
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4">
                        <div className="flex items-center justify-center mx-auto duration-300 cursor-pointer">
                          <AiOutlineDelete
                            onClick={() =>
                              deleteProduct(
                                product?.brandName,
                                product?.categoryName,
                                product?.productName
                              )
                            }
                            className="w-6 h-6 text-red-600"
                          />
                        </div>
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4 flex items-center justify-center h-40">
                        <div className="w-24 h-20">
                          <img
                            src={product?.productImage}
                            alt={product?.productName}
                            className="w-full h-full"
                          />
                        </div>
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4 text-center">
                        {product?.productName}
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4 text-center">
                        {product?.categoryName}
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4 text-center">
                        Tk.
                        {product?.price}
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4 text-center">
                        Tk.
                        {product?.discount}
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4">
                        {product?.isProductCoupon ? (
                          <div className="text-amber-600 flex justify-center flex-col">
                            <p>
                              Exp. Date:{" "}
                              {product?.productCoupon?.expireDate?.slice(0, 10)}
                            </p>
                            <table className=" border-[1px] mt-3">
                              <tbody>
                                <td className="font-semibold border-[1px]">
                                  Code:
                                </td>
                                <td className="font-semibold border-[1px] text-right">
                                  Discount:
                                </td>
                                <tr>
                                  <td className="border-[1px]">
                                    {product?.productCoupon?.couponCode?.map(
                                      (c, i) => (
                                        <p key={i} className="border-[1px]">
                                          {c}
                                        </p>
                                      )
                                    )}
                                  </td>
                                  <td className="text-right">
                                    {product?.productCoupon?.couponDiscount?.map(
                                      (c, i) => (
                                        <p key={i} className="border-[1px]">
                                          {c}{" "}
                                          <span className="text-xs">Tk.</span>
                                        </p>
                                      )
                                    )}
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="text-rose-600">
                            <p>
                              Exp. Date:{" "}
                              {product?.productOccasionally?.expireDate?.slice(
                                0,
                                10
                              )}
                            </p>
                            <p>
                              Occasion:{" "}
                              {product?.productOccasionally?.occasionName}
                            </p>
                            <p>
                              Offer price:{" "}
                              {product?.productOccasionally?.offerPrice}{" "}
                              <span className="text-xs">Tk.</span>
                            </p>
                          </div>
                        )}
                      </td>
                      <td className="border-r-[1px] border-b-[1px] p-4">
                        <Link
                          to={`/admin/products/edit/${product?.brandName}/${product?.categoryName}/${product?.productName}`}
                          state={{ data: product }}
                          className="flex items-center justify-center mx-auto duration-300 cursor-pointer"
                        >
                          <MdOutlineDriveFileRenameOutline
                            className="w-6 h-6 text-green-600
                          "
                          />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-3 font-semibold text-red-600">
              No product to show, select a category
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
