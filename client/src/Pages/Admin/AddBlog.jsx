import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { RxCross1 } from "react-icons/rx";
import toast from "react-hot-toast";
import Api from "../../Axios/api";

const AddBlog = () => {
  const [tags, setTags] = useState([]);
  const [content, setContent] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tagValue, setTagValue] = useState("");
  const [contentValue, setContentValue] = useState("");
  const [showName, setShowName] = useState();
  const [showImgName, setShowImgName] = useState();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  // get categories
  const getCategories = async () => {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleInputs = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();

      const blog = {
        categoryName: data.category,
        author: data.author,
        authorDesignation: data.designation,
        date: data.date,
        title: data.title,
      };

      for (const item in blog) {
        formData.append(item, blog[item]);
      }

      for (const item of content) {
        formData.append("content", item);
      }
      for (const item of tags) {
        formData.append("tags", item);
      }

      formData.append("blogImage", showName);
      formData.append("authorImage", showImgName);
      const res = await Api.post("/blog", formData);
      if (res.status === 201) {
        setLoading(false);
        toast.success("Blog added successfully");
        setTags([]);
        setContent();
        setShowName();
        setShowImgName();
      }
      reset();
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);
  return (
    <div className="container mx-auto mt-10">
      <h3 className="text-2xl font-semibold">Add blog</h3>
      <form
        onSubmit={handleSubmit(handleInputs)}
        className="w-[90rem] space-y-5 mt-5"
      >
        <div className="flex items-center w-full gap-5">
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Select a category</label>
            <select
              {...register("category")}
              required
              className={`p-4 outline-none border-[1px] rounded-md w-full shadow-lg`}
            >
              {categories?.map((category) => (
                <option value={category.categoryName} key={category._id}>
                  {category.categoryName}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Title</label>
            <input
              type="text"
              {...register("title")}
              required
              placeholder="Title"
              className="p-4 outline-none border-[1px] rounded-md w-full shadow-lg"
            />
          </div>
        </div>
        <div className="flex w-full gap-5">
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Content</label>
            <div className="p-3 space-y-3 bg-white rounded-md shadow-lg border-[1px]">
              <div className="flex items-start gap-2">
                <textarea
                  type="text"
                  rows="3"
                  value={contentValue}
                  onChange={(e) => setContentValue(e.target.value)}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Content"
                />
                <div
                  onClick={() => {
                    setContent([...content, contentValue]);
                    setContentValue("");
                  }}
                  className="px-5 py-4 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
                >
                  Add
                </div>
              </div>
              <div
                className={`overflow-auto space-y-3  rounded-md ${
                  content?.length > 0
                    ? "h-[12rem] border-[1px] shadow-inner p-2"
                    : "h-0"
                }`}
              >
                {content?.map((tag, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 p-2 bg-white border-dotted rounded-md shadow-lg border-[1px]"
                  >
                    <p>{tag}</p>
                    <RxCross1
                      onClick={() => {
                        const filteredTag = content.filter(
                          (_, id) => id !== idx
                        );
                        setContent(filteredTag);
                      }}
                      className="w-8 h-8 text-red-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Tags</label>
            <div className="p-3 space-y-3 bg-white rounded-md shadow-lg border-[1px]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={tagValue}
                  onChange={(e) => setTagValue(e.target.value)}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Tag"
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
                className={`overflow-auto flex gap-3 items-center flex-wrap rounded-md ${
                  tags?.length > 0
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
          </div>
        </div>
        <div className="flex items-center w-full gap-5">
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Author</label>
            <input
              type="text"
              {...register("author")}
              placeholder="Author"
              required
              className="p-4 outline-none border-[1px] rounded-md w-full shadow-lg"
            />
          </div>
          <div className="w-1/2 space-y-3">
            <label className="text-lg font-semibold">Author designation</label>
            <input
              type="text"
              {...register("designation")}
              required
              placeholder="Author designation"
              className="p-4 outline-none border-[1px] rounded-md w-full shadow-lg"
            />
          </div>
        </div>
        <div className="flex items-center w-full gap-5">
          <div className="w-full space-y-5">
            <h5 className="text-lg font-semibold">Upload image</h5>
            <div className="p-10 border rounded-lg shadow-lg bg-gradient-to-tl from-purple-700 to-pink-500">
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
                    const maxSize = 1024 * 1024; // 1MB
                    if (e.target.files[0].size > maxSize) {
                      alert("File size exceeds 1MB limit.");
                      e.target.value = null; // Reset input
                      return;
                    }
                    setShowName(imageFile);
                  }
                }}
                required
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

          <div className="w-full space-y-5">
            <h5 className="text-lg font-semibold">Upload author image</h5>
            <div className="p-10 border rounded-lg shadow-lg bg-gradient-to-tl from-purple-700 to-pink-500">
              <label htmlFor="imgfile">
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
                    const maxSize = 1024 * 1024; // 1MB
                    if (e.target.files[0].size > maxSize) {
                      alert("File size exceeds 1MB limit.");
                      e.target.value = null; // Reset input
                      return;
                    }
                    setShowImgName(imageFile);
                  }
                }}
                className="hidden"
                id="imgfile"
                type="file"
              />
              <div className="">
                {showImgName !== undefined && (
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
                            {showImgName?.name}
                          </span>
                        </p>
                        <p className="text-gray-300">
                          <span>
                            {(showImgName?.size / 1024).toFixed(1)} KB
                          </span>{" "}
                          <span className="mr-4 text-gray-300">
                            ({showImgName?.type})
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <button className="border-[1px] py-3 w-1/2 rounded-md font-semibold hover:bg-gradient-to-tl hover:from-purple-700 hover:to-pink-500 hover:text-white shadow-lg ">
          {loading ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
