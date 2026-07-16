import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Api from "../../Axios/api";
import { RxCross2 } from "react-icons/rx";

const code = import.meta.env.VITE_CATEGORY;
const Category = () => {
  const [brands, setBrands] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [categoryID, setCategoryID] = useState("");
  const { register, handleSubmit, reset, watch } = useForm();
  const navigate = useNavigate();
  const brandValue = watch("brandName", "");

  const handleData = async (data) => {
    try {
      const res = await Api.post(`/category/${brandValue}`, data);
      // console.log(res);
      if (res.status === 201) {
        toast.success("Category added successfully");
      }
    } catch (error) {
      console.error(error);
    }
    reset();
  };

  // get brands and categories
  const getBrandAndCategories = async () => {
    try {
      const res = await Api.get("/sideBar");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // delete a category
  const deleteCategory = async (_id) => {
    setIsLoading(true);
    try {
      if (inputValue !== code) {
        toast.error("Authorization failed!");
        setDeleteModal(false);
        setIsLoading(false);
        setInputValue("");
        return;
      }
      const filt = brands?.categoryList?.filter((brand) => brand._id !== _id);
      setBrands(filt);

      const res = await Api.delete(`/category/${_id}`);
      if (res.status == 200) {
        toast.success("Category deleted successfully");
        getBrandAndCategories();
        setIsLoading(false);
        setDeleteModal(false);
        setInputValue("");
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  useEffect(() => {
    getBrandAndCategories();
  }, []);
  return (
    <div
      className={`container mx-auto mt-10 ${
        deleteModal
          ? "before:bg-black/85 before:w-screen before:min-h-[110dvh] before:z-30 before:absolute  before:top-0 overflow-hidden"
          : ""
      } `}
    >
      <h3 className="text-2xl font-semibold">Add category</h3>
      <div className="flex gap-20 mt-5">
        <div>
          <form
            onSubmit={handleSubmit(handleData)}
            className="w-[40rem] flex flex-col gap-5 items-start p-5 bg-white rounded-md shadow-lg"
          >
            <h5 className="text-lg font-semibold">Select a brand</h5>
            <select
              name="brand"
              defaultValue="Select a brand"
              className="p-4 outline-none border-[1px] rounded-md w-full"
              {...register("brandName")}
              required
            >
              <option disabled>Select a brand</option>
              {brands?.map((brand, i) => (
                <option value={brand.brandName} key={i}>
                  {brand.brandName}
                </option>
              ))}
            </select>

            {brandValue !== "Select a brand" && brandValue !== "" && (
              <input
                type="text"
                className="w-full p-4 outline-none border-[1px] rounded-md"
                placeholder="Category Name"
                {...register("categoryName")}
              />
            )}
            <button className="border-[1px] px-12 py-3 w-full rounded-md font-semibold hover:bg-gradient-to-tl hover:from-purple-700 hover:to-pink-500 hover:text-white shadow-lg">
              Add
            </button>
          </form>
        </div>
        {brandValue !== "Select a brand" && brandValue !== "" && (
          <div className="p-5 bg-white rounded-md shadow-lg w-[40%] space-y-4">
            <h3 className="text-2xl font-semibold">Brand categories</h3>
            <hr />
            {brandValue &&
              brands
                ?.find((brand) => brand?.brandName === brandValue)
                ?.categoryList?.map((category, i) => (
                  <>
                    <div className="flex justify-between items-center gap-10">
                      <div
                        onClick={() =>
                          navigate(
                            `/admin/products/${brandValue}/${category?.categoryName}`
                          )
                        }
                        key={i}
                        className="p-3 duration-300 rounded-md cursor-pointer hover:text-white hover:bg-gray-950 w-full flex items-center gap-2"
                      >
                        <p className="text-lg font-semibold">
                          {category?.categoryName}
                        </p>
                        <p>({category?.totalProduct})</p>
                      </div>
                      <RxCross2
                        onClick={() => (
                          setDeleteModal(true),
                          setCategoryID(category?._id),
                          setTimeout(() => {
                            setAnimate(false);
                          }, 500)
                        )}
                        className="w-8 h-8 text-red-600 cursor-pointer"
                      />
                    </div>
                  </>
                ))}
            {/* delete modal */}
            <div
              className={`bg-white shadow-lg rounded-md p-5 duration-300 absolute z-30 w-[30rem] -translate-x-44 ${
                deleteModal ? "scale-100" : "scale-0"
              }`}
            >
              <h3
                className={`${
                  animate
                    ? "text-right text-blue-600"
                    : "text-left text-red-600"
                } transition-all duration-300`}
              >
                Secret code
              </h3>
              <div>
                <input
                  type="password"
                  value={inputValue}
                  onChange={handleInputChange}
                  className="outline-none border-[1px] py-3 px-4 w-full"
                  placeholder="xxxx"
                />
                <RxCross2
                  onClick={() => (setDeleteModal(false), setAnimate(false))}
                  className="w-5 h-6 text-red-600 cursor-pointer absolute top-14 right-8"
                />
              </div>
              <button
                onClick={() => {
                  if (categoryID !== "") {
                    deleteCategory(categoryID);
                  }
                  return;
                }}
                className="w-full mt-4 bg-gray-800 hover:bg-gray-950 duration-300 text-white py-3 rounded-md font-semibold uppercase"
              >
                {isLoading ? "Confirming..." : "Confirm"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
