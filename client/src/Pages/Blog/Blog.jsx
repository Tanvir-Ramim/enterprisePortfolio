import { Link, useLocation } from "react-router-dom";
import BlogCard from "../../Components/BlogCard";
import { blogs } from "../../Constants";
import { memo, useEffect, useState } from "react";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import Api from "../../Axios/api";
import { IoIosArrowForward } from "react-icons/io";

const Blog = () => {
  const [filteredBlog, setFilteredBlog] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cat, setCat] = useState("");
  const [limitBlog, setLimitBlog] = useState(10);
  const [showCat, setShowCat] = useState(false);
  const { pathname } = useLocation();
  useTitle(`${pathname}/${cat}`);
  console.log(pathname);
  // get categories
  const getCategories = async () => {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log(categories);
  // get blog by category
  const getBlog = async (category) => {
    setCat(category);
    try {
      const res = await Api.get(
        `/blog/${cat === undefined ? categories[0]?.categoryName : category}`
      );
      setFilteredBlog(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // show more blog functionality
  const showMoreBlog = () => {
    setLimitBlog((prev) => (prev < blogs?.length ? prev + 10 : prev));
  };

  // effect
  useEffect(() => {
    getCategories();
  }, []);
  useEffect(() => {
    getBlog();
  }, [categories]);

  // memorize blog card
  const MemorizedBlogCard = memo(BlogCard);
  return (
    <div className="container mx-auto mt-5 px-4 md:px-0">
      <div className="mx-3">
        <Breadcrumbs prevPath="" path={`${pathname}/${cat ? cat : "All"}`} />
      </div>

      {/* sm device categories */}
      <div className="xl:hidden block mx-3 mt-4">
        <h6
          className=" font-semibold cursor-pointer bg-btnPrimary hover:bg-primary duration-300 text-white text-center py-1 rounded-t-md"
          onClick={() => setShowCat(!showCat)}
        >
          Categories
        </h6>
        <div
          className={`space-y-2 ${
            showCat ? "h-44 p-2" : "h-0"
          } overflow-auto duration-200 bg-gray-50 shadow-lg rounded-b-md`}
        >
          {categories?.map((cat) => (
            <>
              <div
                key={cat?._id}
                className="px-3 py-1 duration-300 rounded-md hover:bg-primary hover:text-white"
                onClick={() => (getBlog(cat?.categoryName), setShowCat(false))}
              >
                <p className="cursor-pointer">{cat?.categoryName}</p>
              </div>{" "}
              <hr />
            </>
          ))}
        </div>
      </div>

      <div className="flex w-full gap-10">
        <div className="xl:w-[80%] mt-5">
          <div className="grid grid-cols-1 gap-5 mx-3 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlog?.length > 0 ? (
              filteredBlog?.map((blog) => (
                <Link
                  to={`/blog-details/${blog?._id}`}
                  key={blog?._id}
                  state={{ blog: blog, categoryBlogs: filteredBlog }}
                >
                  <MemorizedBlogCard blog={blog} />
                </Link>
              ))
            ) : (
              <p className="text-red-600 font-semibold">
                There is no blog in this category
              </p>
            )}
          </div>
          {blogs?.length > limitBlog && (
            <div className="flex justify-center">
              <button
                onClick={showMoreBlog}
                className="py-3 mt-5 font-semibold text-center text-white duration-300 rounded-md shadow-lg hover:bg-btnPrimary bg-primary px-9 text-sm md:text-base"
              >
                Show more
              </button>
            </div>
          )}
        </div>
        <div className="hidden xl:block w-[20%] h-[625px] overflow-auto">
          <div className="space-y-2">
            <h6 className="text-lg font-semibold border-b pb-2 text-primary">
              Categories
            </h6>

            {categories?.map((cat) => (
              <>
                <div
                  key={cat?._id}
                  className="px-3 py-2 duration-300 rounded-md hover:bg-primary hover:text-white bg-slate-200 flex justify-between font-medium capitalize text-primary"
                >
                  <p
                    onClick={() => getBlog(cat?.categoryName)}
                    className="cursor-pointer"
                  >
                    {cat?.categoryName}
                  </p>
                  <IoIosArrowForward />
                </div>{" "}
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
