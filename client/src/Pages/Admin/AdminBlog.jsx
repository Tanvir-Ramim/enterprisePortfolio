import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Api from "../../Axios/api";
import { FcCalendar } from "react-icons/fc";
import toast from "react-hot-toast";

const AdminBlog = () => {
  const [blog, setBlog] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState([]);
  const [blogMsg, setBlogMsg] = useState("");

  const blogs = async (categoryName) => {
    try {
      const res = await Api.get(`/blog/${categoryName}`);
      setBlog(res.data.data);
      setBlogMsg(res.data.message);
    } catch (error) {
      console.error(error);
    }
  };

  const getCategories = async () => {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // selected blogs
  const selectedBlogs = (e) => {
    const selectedValue = e.target.value;
    setSelectedBlog((prevSelected) => {
      if (prevSelected.includes(selectedValue)) {
        // If already selected, remove it
        return prevSelected.filter((item) => item !== selectedValue);
      } else {
        // If not selected, add it
        return [...prevSelected, selectedValue];
      }
    });
  };

  const deleteBlogs = async () => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete these blogs?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/blog/blog-list`, {
        data: { idList: selectedBlog },
      });

      if (res.status === 200) {
        const filt = blog.filter((item) => !selectedBlog.includes(item._id));
        setBlog(filt);
        toast.success("Orders deleted successfully");
        selectedBlog([]);
        blogs();
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="mx-auto mt-10 space-y-10 container">
      <div>
        <Link
          to="/admin/blog/add-blog"
          className="py-3 text-white duration-300 bg-gray-800 rounded-md px-9 hover:bg-gray-950"
        >
          Add Blog
        </Link>
      </div>

      <div className="flex justify-between w-full gap-5">
        <div className="w-[17%]">
          <h6 className="text-lg font-semibold">Categories</h6>
          <hr />
          <ul className="space-y-3 mt-5">
            {categories?.map((category) => (
              <li
                onClick={() => blogs(category.categoryName)}
                key={category._id}
              >
                <p className="py-3 text-center text-white duration-300 bg-gray-800 rounded-md cursor-pointer px-9 hover:bg-gray-950 hover:rounded-none">
                  {category.categoryName}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-[85%]">
          {blogMsg !== "" && (
            <div className="p-3 w-full rounded-md bg-primary">
              <p className="text-xs font-semibold text-center text-white sm:text-sm">
                {blogMsg}
              </p>
            </div>
          )}
          {selectedBlog?.length > 0 && (
            <div className="mt-5">
              {selectedBlog.length > 0 && (
                <button
                  onClick={deleteBlogs}
                  className="py-3 mb-3 font-medium text-white duration-300 bg-red-600 rounded-md hover:bg-red-800 px-7"
                >
                  Delete {selectedBlog.length}{" "}
                  <span>{selectedBlog.length > 1 ? "items" : "item"}</span>
                </button>
              )}
            </div>
          )}
          <div className="grid grid-cols-3 gap-3 mt-5">
            {blog?.map((blog) => (
              <div
                key={blog._id}
                className="px-2 py-4 rounded-md shadow-lg group relative"
              >
                <div>
                  <div className="relative">
                    <img
                      src={blog?.blogImage?.secure_url}
                      alt={blog?.title}
                      className="h-[20rem] rounded-lg w-full"
                    />
                    <p className="absolute z-10 flex items-center gap-2 px-4 py-2 text-white rounded-lg shadow-lg backdrop-blur-md top-3 left-3">
                      <FcCalendar className="w-6 h-6" />{" "}
                      {blog?.createdAt.split("-").join("/").slice(5, 10)}
                    </p>

                    <input
                      type="checkbox"
                      name={blog?.title}
                      value={blog?._id}
                      checked={selectedBlog.includes(blog?._id)}
                      onChange={selectedBlogs}
                      className="absolute top-0 right-0 hidden group-hover:block checked:block w-8 h-8 cursor-pointer"
                    />
                  </div>

                  <div className="mt-5">
                    <p>
                      <b className="text-lg">About {blog?.categoryName}:</b>
                      <span className="ml-2">{blog?.title}</span>
                    </p>{" "}
                    <div>
                      <p className="line-clamp-3">{blog.content[0]}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <img
                        src={blog?.authorImage?.secure_url}
                        alt="author image"
                        className="w-5 h-5 rounded-full"
                      />
                      <p>{blog?.author}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mx-3 mt-5">
                  {blog?.tags?.map((tag, i) => (
                    <p
                      key={i}
                      className="gap-2 text-sm rounded-md odd:bg-gray-500 odd:text-white odd:px-4 odd:py-2 even:bg-gray-800 even:text-white even:px-4 even:py-2"
                    >
                      {tag}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminBlog;
