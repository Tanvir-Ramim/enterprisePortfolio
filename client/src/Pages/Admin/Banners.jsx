import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { RxCross1 } from "react-icons/rx";
import Api from "../../Axios/api";
import { useForm } from "react-hook-form";

const Banners = () => {
  const [showName, setShowName] = useState();
  const [banners, setBanners] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagValue, setTagValue] = useState("");
  const [isLoading, setIsLoading] = useState({ loading: false, index: 0 });
  const { register, handleSubmit, reset, watch } = useForm();
  const positionValue = watch("position", "");
  // console.log(positionValue);

  // get banners
  const getBanners = async () => {
    try {
      const res = await Api.get("/banner");
      setBanners(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // add banner
  const formData = async (data) => {
    setIsLoading({ loading: true, index: 1 });

    const fill = banners.filter((banner) => banner.position === positionValue);
    // console.log(fill);
    if (fill.length > 0 && positionValue !== "Banner") {
      toast.error("Banner position already existed");
      setIsLoading({ loading: false });
      return;
    }
    if (positionValue === "Offer" && tags.length === 0) {
      toast.error("Expire date required");
      setIsLoading({ loading: false });
      return;
    }
    try {
      const banner = {
        title: data.bannerTitle,
        position: data.position,
        tags: tags,
        bannerImage: showName,
      };

      const formData = new FormData();

      for (const key in banner) {
        if (key === "tags") {
          banner.tags.forEach((tag) => {
            formData.append("tags[]", tag);
          });
        } else {
          formData.append(key, banner[key]);
        }
      }

      const res = await Api.post(`/banner`, formData);
      if (res.status === 201) {
        toast.success("Banner added successfully");
        setTags([]);
        setIsLoading({ loading: false, index: 1 });
        setShowName(undefined);
        getBanners();
      }
      reset();
    } catch (error) {
      console.error(error);
      setIsLoading({ loading: false, index: 1 });
    }
  };

  // delete a banner
  const deleteBanner = async (_id) => {
    setIsLoading({ loading: true, index: 2 });
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this brand?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/banner/${_id}`);

      if (res.status == 200) {
        toast.success("Banner deleted successfully");
        getBanners();
      }
      setIsLoading({ loading: false, index: 2 });
    } catch (error) {
      console.error(error);
      setIsLoading({ loading: false, index: 2 });
    }
  };

  useEffect(() => {
    getBanners();
  }, []);

  return (
    <div className="container mx-auto relative mt-10">
      <div>
        <h3 className="mt-10 text-2xl font-semibold">Add banner</h3>
        <form
          onSubmit={handleSubmit(formData)}
          className="w-[70rem] flex flex-col items-start justify-between gap-5 mt-5"
        >
          {/* position */}
          <div className="flex flex-col w-full gap-2">
            <label htmlFor="position" className="font-semibold">
              Select a position
            </label>
            <select
              name="position"
              {...register("position")}
              className="outline-none border-[1px] p-3 w-1/2 rounded-md"
              required
            >
              <option value="Banner">Banner</option>
              <option value="Offer">Offer</option>
              <option value="ad1">Advertise 1</option>
              <option value="ad2">Advertise 2</option>
              <option value="ad3">Advertise 3</option>
              <option value="ad4">Advertise 4</option>
            </select>
          </div>

          {/* title */}
          <div className="flex flex-col w-full gap-2 ">
            <label htmlFor="bannerTitle" className="font-semibold">
              {positionValue === "Banner" ? "Title" : "Product Link"}
            </label>
            <input
              type="text"
              {...register("bannerTitle")}
              className="outline-none border-[1px] p-3 w-1/2 rounded-md"
              placeholder={
                positionValue === "Banner" ? "Title" : "Product Link"
              }
              required
            />
          </div>

          {/* tags */}
          <div className="w-1/2 space-y-5 border-[1px] shadow-lg p-3 rounded-md">
            <h5 className="text-lg font-semibold">
              {positionValue === "Offer"
                ? tags.length > 0
                  ? "Product Name"
                  : "Expire date"
                : "Add tags"}
            </h5>
            <div className="flex items-center gap-2">
              <input
                type={
                  positionValue === "Offer"
                    ? tags.length > 0
                      ? "text"
                      : "date"
                    : "text"
                }
                value={tagValue}
                onChange={(e) => setTagValue(e.target.value)}
                className="w-full p-4 outline-none border-[1px] rounded-md"
                placeholder="[Product name,tags]"
              />
              <div
                onClick={() => {
                  if (tags?.length === 3) {
                    toast.error("You can not add more than 3 tags");
                    return;
                  }
                  setTags([...tags, tagValue]);
                  setTagValue("");
                }}
                className="px-5 py-4 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
              >
                Add
              </div>
            </div>
            <div
              className={`overflow-auto flex gap-3 items-center flex-wrap ${
                tags.length > 0
                  ? "h-[4.5rem] border-[1px] shadow-inner p-2"
                  : "h-0"
              }`}
            >
              {tags?.map((tag, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-2 bg-white rounded-md shadow-lg"
                >
                  <p>{tag}</p>
                  <RxCross1
                    onClick={() => {
                      const filteredTag = tags.filter((_, id) => id !== idx);
                      setTags(filteredTag);
                    }}
                    className="w-4 h-4 text-red-600 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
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
        <h3 className="mt-10 text-2xl font-semibold">Your banners</h3>
        <p>Total banners: {banners?.length}</p>
        <div className="mt-5">
          {banners && banners.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 md:grid-cols-2 ">
              {banners.map((banner) => (
                <div
                  key={banner?._id}
                  className="space-y-5 bg-white border-[1px] rounded-md shadow-lg group"
                >
                  <div className="w-auto overflow-hidden h-64 rounded-t-md">
                    <img
                      src={banner?.bannerImage[0]?.secure_url}
                      alt={banner?.title}
                      className="object-cover w-full h-full duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="space-y-3 ">
                    <h4 className="px-3 text-[14px] font-semibold line-clamp-2 ">
                      {banner?.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 px-3">
                      <p className="font-semibold"> Tags: </p>
                      <div className="flex items-start gap-2">
                        {banner?.tags?.map((tag, i) => (
                          <div
                            key={i}
                            className="px-5 py-1 font-semibold text-white rounded-md odd:bg-sky-600 even:bg-teal-500"
                          >
                            <p className="text-sm">{tag}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <h6 className="px-3 font-semibold">
                      Position:{" "}
                      <span className="font-normal">{banner?.position}</span>
                    </h6>
                    <div className="flex items-start justify-between p-3">
                      <button
                        onClick={() => deleteBanner(banner?._id)}
                        className=" relative z-20 border-[1px] px-4 md:px-9 lg:px-9 py-2 md:py-3 lg:py-3 text-xs md:text-sm lg:text-sm font-medium before:absolute before:w-0 before:h-full before:bg-red-600 before:top-0 before:left-0 before:-z-10 hover:before:w-full before:transition-all before:duration-[400ms] hover:text-white rounded-md before:rounded-md"
                      >
                        {isLoading.loading === true && isLoading.index === 2
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-semibold text-red-600">No banner to show</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Banners;
