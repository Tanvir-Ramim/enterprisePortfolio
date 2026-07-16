import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Api from "../../Axios/api";
import { RxCross2 } from "react-icons/rx";

const code = import.meta.env.VITE_BRAND;

const Brands = () => {
  const [showName, setShowName] = useState();
  const [editImg, setEditImg] = useState();
  const [editInfo, setEditInfo] = useState({ brandName: "", public_id: "" });
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState({ loading: false, index: 0 });
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const { register, handleSubmit, reset } = useForm();

  // get brands
  const getBrands = async () => {
    try {
      const res = await Api.get("/brand/optimize");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // add brand
  const formData = async (data) => {
    setIsLoading({ loading: true, index: 1 });
    try {
      const brand = {
        brandName: data.brandName,
        brandImage: showName,
      };

      const formData = new FormData();

      formData.append("brandName", brand.brandName);
      formData.append("brandImage", brand.brandImage);

      const res = await Api.post(`/brand`, formData);
      if (res.status === 201) {
        toast.success("Brand added successfully");
        reset();
        setIsLoading({ loading: false, index: 1 });
        setShowName(undefined);
      }
      getBrands();
    } catch (error) {
      console.error(error);
      setIsLoading({ loading: false, index: 1 });
    }
  };

  // delete a brand
  const deleteBrand = async (id, public_id) => {
    setIsLoading({ loading: true, index: 2 });
    try {
      if (inputValue !== code) {
        toast.error("Authorization failed!");
        setDeleteModal(false);
        setIsLoading({ loading: false, index: 2 });
        setInputValue("");
        return;
      }
      const filt = brands.filter((brand) => brand._id !== id);
      setBrands(filt);

      const res = await Api.delete(`/brand/${id}/${public_id}`);
      if (res.status == 200) {
        toast.success("Brand deleted successfully");
      }
      setIsLoading({ loading: false, index: 2 });
      setDeleteModal(false);
      setInputValue("");
    } catch (error) {
      console.error(error);
      setIsLoading({ loading: false, index: 2 });
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // update brand
  const updateBrand = async () => {
    const formData = new FormData();
    formData.append("brandImage", editImg);
    try {
      const res = await Api.patch(
        `/brand/${editInfo.brandName}/${editInfo.public_id}`,
        formData
      );
      console.log(res);
      if (res.status === 200) {
        toast.success("Brand updated successfully");
      }
      getBrands();
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getBrands();
  }, []);

  return (
    <div className={`container mt-10 relative`}>
      {/**/}
      <div>
        <h3 className="mt-10 text-2xl font-semibold">Add brand</h3>
        <form
          onSubmit={handleSubmit(formData)}
          className="w-[70rem] flex flex-col items-start justify-between gap-5 mt-5"
        >
          <input
            type="text"
            {...register("brandName")}
            className="outline-none border-[1px] p-3 w-1/2 rounded-md"
            placeholder="Brand Name"
          />
          <div className="w-full space-y-5">
            <h5 className="text-lg font-semibold">Upload image</h5>
            <div className="w-1/2 p-10 border rounded-lg shadow-lg bg-gradient-to-tl from-purple-700 to-pink-500">
              <label htmlFor="file6">
                <div className="flex flex-col items-center justify-center gap-8 p-10 border border-white border-dashed rounded-lg cursor-pointer">
                  <svg
                    width={35}
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="white"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      <g id="Complete">
                        <g id="upload">
                          {" "}
                          <g>
                            <path
                              d="M3,12.3v7a2,2,0,0,0,2,2H19a2,2,0,0,0,2-2v-7"
                              fill="none"
                              stroke="white"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            ></path>
                            <g>
                              {" "}
                              <polyline
                                data-name="Right"
                                fill="none"
                                id="Right-2"
                                points="7.9 6.7 12 2.7 16.1 6.7"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              ></polyline>{" "}
                              <line
                                fill="none"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                x1="12"
                                x2="12"
                                y1="16.3"
                                y2="4.8"
                              ></line>
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </svg>
                  <div className="px-4 py-2 mx-auto font-medium bg-white rounded-lg w-max">
                    Browse
                  </div>
                </div>
              </label>
              <input
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const imageFile = e.target.files[0];
                    setShowName(imageFile);
                  }
                }}
                className="hidden"
                id="file6"
                type="file"
              />
              <div className="">
                {showName !== undefined && (
                  <div className="flex justify-between pt-4">
                    <div className="flex items-center gap-6">
                      <div className="w-[10%] ">
                        <svg
                          width={45}
                          viewBox="-3 0 32 32"
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          fill="#000000"
                        >
                          <g strokeWidth="0"></g>
                          <g strokeLinecap="round" strokeLinejoin="round"></g>
                          <g>
                            <g
                              id="Page-1"
                              stroke="none"
                              strokeWidth="1"
                              fill="none"
                              fillRule="evenodd"
                            >
                              <g
                                id="Icon-Set"
                                transform="translate(-154.000000, -99.000000)"
                                fill="white"
                              >
                                <path
                                  d="M174,107 C172.896,107 172,106.104 172,105 L172,101 L178,107 L174,107 L174,107 Z M178,127 C178,128.104 177.104,129 176,129 L158,129 C156.896,129 156,128.104 156,127 L156,103 C156,101.896 156.896,101 158,101 L169.972,101 C169.954,103.395 170,105 170,105 C170,107.209 171.791,109 174,109 L178,109 L178,127 L178,127 Z M172,99 L172,99.028 C171.872,99.028 171.338,98.979 170,99 L158,99 C155.791,99 154,100.791 154,103 L154,127 C154,129.209 155.791,131 158,131 L176,131 C178.209,131 180,129.209 180,127 L180,109 L180,107 L172,99 L172,99 Z"
                                  id="file-document"
                                ></path>
                              </g>
                            </g>
                          </g>
                        </svg>
                      </div>
                      <div className="w-[90%] space-y-1">
                        <p className="flex items-center gap-px font-medium">
                          <span className="text-white truncate">
                            {showName?.name}
                          </span>
                        </p>
                        <p className="text-gray-300">
                          <span>{(showName?.size / 1024).toFixed(1)} KB</span>{" "}
                          <span className="mr-4 text-gray-300">
                            ({showName?.type})
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <button className="border-[1px] px-12 py-3 w-1/2 rounded-md font-semibold hover:bg-gradient-to-tl hover:from-purple-700 hover:to-pink-500 hover:text-white shadow-lg">
            {isLoading.loading === true && isLoading.index === 1
              ? "Adding..."
              : "Add"}
          </button>
        </form>
      </div>

      <div className="">
        <h3 className="mt-10 text-2xl font-semibold">Brands</h3>
        <p>Total brands: {brands?.length}</p>
        <div className="mt-5">
          {brands && brands?.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-4 md:grid-cols-2">
              {brands.map((brand) => (
                <>
                  <div
                    key={brand?._id}
                    className="space-y-5 bg-white border-[1px] rounded-md shadow-lg group"
                  >
                    <div className="w-auto overflow-hidden h-64 rounded-t-md px-4">
                      <img
                        src={brand?.brandImage?.secure_url}
                        alt={brand?.brandName}
                        className="object-contain w-full h-full duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="space-y-3">
                      <h4 className="px-3 text-xl font-semibold">
                        {brand?.brandName}
                      </h4>
                      <div className="px-3 space-y-2">
                        <p className="font-semibold">
                          Total Categories:{" "}
                          <span className="text-sm font-medium">
                            {brand?.totalCategory}
                          </span>
                        </p>
                        <p className="font-semibold">
                          Total Products:{" "}
                          <span className="text-sm font-medium">
                            {brand?.totalProduct}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-start justify-between p-3">
                        <button
                          onClick={() => {
                            setDeleteModal(true);
                            setTimeout(() => {
                              setAnimate(false);
                            }, 500);
                          }}
                          className=" relative z-20 border-[1px] px-4 md:px-9 lg:px-9 py-2 md:py-3 lg:py-3 text-xs md:text-sm lg:text-sm font-medium before:absolute before:w-0 before:h-full before:bg-red-600 before:top-0 before:left-0 before:-z-10 hover:before:w-full before:transition-all before:duration-[400ms] hover:text-white rounded-md before:rounded-md"
                        >
                          {isLoading.loading === true && isLoading.index === 2
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                        <button
                          onClick={() => {
                            setEditModal(true);
                            setEditInfo({
                              brandName: brand.brandName,
                              public_id: brand.brandImage.public_id,
                            });
                          }}
                          className=" relative z-20 border-[1px] px-4 md:px-9 lg:px-9 py-2 md:py-3 lg:py-3 text-xs md:text-sm lg:text-sm font-medium before:absolute before:w-0 before:h-full before:bg-teal-600 before:top-0 before:right-0 before:-z-10 hover:before:w-full before:transition-all before:duration-[400ms] hover:text-white rounded-md before:rounded-md"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* delete modal */}
                  <div
                    className={`bg-white shadow-lg rounded-md p-5 duration-300 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 w-[30rem] ${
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
                        onClick={() => setDeleteModal(false)}
                        className="w-5 h-6 text-red-600 cursor-pointer absolute top-14 right-8"
                      />
                    </div>
                    <button
                      onClick={() =>
                        deleteBrand(brand?._id, brand?.brandImage?.public_id)
                      }
                      className="w-full mt-4 bg-gray-800 hover:bg-gray-950 duration-300 text-white py-3 rounded-md font-semibold uppercase"
                    >
                      {isLoading.loading ? "Confirming..." : "Confirm"}
                    </button>
                  </div>
                </>
              ))}

              {/* edit modal */}
              <div
                className={`bg-white shadow-lg rounded-md p-5 duration-300 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 w-[30rem] ${
                  editModal ? "scale-100" : "scale-0"
                }`}
              >
                <div className="w-full space-y-5">
                  <div className="flex items-center justify-between">
                    <h5 className="text-lg font-semibold">Edit image</h5>
                    <RxCross2
                      onClick={() => (setEditModal(false), setEditImg())}
                      className="w-5 h-6 text-red-600 cursor-pointer"
                    />
                  </div>
                  <div className="p-10 border border-dashed rounded-md">
                    <label htmlFor="editImg" className="">
                      <p className="py-3 font-semibold text-center text-white uppercase duration-300 bg-gray-800 rounded-md px-9 hover:bg-gray-950">
                        {" "}
                        Upload image
                      </p>
                      {editImg !== undefined && (
                        <div className="mt-2 space-y-1">
                          <p className="flex items-center justify-center gap-px font-medium">
                            <span className="truncate">{editImg?.name}</span>
                          </p>
                          <p className="text-center text-gray-500">
                            <span>{(editImg?.size / 1024).toFixed(1)} KB</span>{" "}
                            <span className="mr-4 text-gray-500">
                              ({editImg?.type})
                            </span>
                          </p>
                        </div>
                      )}
                    </label>
                    <input
                      type="file"
                      id="editImg"
                      onChange={(e) => setEditImg(e.target.files[0])}
                      className="p-10 cursor-pointer hidden"
                    />
                  </div>
                  <button
                    onClick={() => (
                      updateBrand(), setEditModal(false), setEditImg()
                    )}
                    className="w-full py-3 mt-3 text-white duration-300 bg-gray-800 rounded-md hover:bg-gray-950"
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="font-semibold text-red-600">No brand to show</p>
          )}
        </div>
      </div>

      {/* Overlay */}
      {editModal || deleteModal ? (
        <div className={`fixed inset-0 bg-black/55 z-20`}></div>
      ) : null}
    </div>
  );
};

export default Brands;
