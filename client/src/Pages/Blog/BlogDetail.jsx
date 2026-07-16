import { Link, useLocation, useNavigate } from "react-router-dom";
import { SwiperSlide, Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/bundle";
import { FcCalendar } from "react-icons/fc";
import ProductCard from "../../Components/ProductCard";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import Api from "../../Axios/api";
import { useEffect, useState } from "react";

const BlogDetail = () => {
  const [categoryProducts, setCategoryProducts] = useState([]);
  const navigate = useNavigate();
  const { blog, categoryBlogs } = useLocation().state || {};

  useEffect(() => {
    if (!blog) {
      navigate("/blog");
      return;
    }
  }, [useLocation().state]);

  useTitle(`Blog Details: ${blog?._id}`);

  // sort blogs by date
  const sortedBlogs = categoryBlogs
    ? [...categoryBlogs].sort((a, b) => {
        const dateA = new Date(a?.createdAt);
        const dateB = new Date(b?.createdAt);
        return dateB - dateA;
      })
    : [];

  // get category product
  const getCategoryProduct = async () => {
    try {
      const res = await Api.get(`/product/${blog?.categoryName}`);
      // console.log(res);
      setCategoryProducts(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // effect
  useEffect(() => {
    if (blog && categoryBlogs && categoryBlogs.length > 0) {
      getCategoryProduct();
    }
  }, [blog, categoryBlogs]);
  return (
    <div className="container mx-auto mt-5 px-4">
      <div className="mx-3">
        <Breadcrumbs
          prevPath="blog"
          path={`/blog-details/${blog?.title?.slice(0, 20) + "..."}`}
        />
      </div>
      <div className="flex flex-col w-full gap-10 mt-5 lg:flex-row ">
        <div className="lg:w-[75rem] bg-gray-50 shadow-lg rounded-md p-5">
          <div className="flex flex-col justify-center gap-3">
            <div className="w-1/2 px-3 py-1 mx-auto rounded-md bg-primary">
              <p className="text-xs font-semibold text-center text-white sm:text-sm">
                {blog?.categoryName}
              </p>
            </div>
            <h3 className="text-2xl font-semibold text-center">
              {blog?.title}
            </h3>
            <div className="text-center flex items-center justify-center gap-3">
              <img
                src={blog?.authorImage?.secure_url}
                alt={blog?.author}
                className="w-8 h-8 rounded-full"
              />{" "}
              <p>{blog?.author}</p>
            </div>
          </div>
          <div className="mx-3 mt-5">
            <div className="relative">
              <img
                src={blog?.blogImage?.secure_url}
                alt={blog?.title}
                className="lg:w-full lg:h-[38rem] rounded-lg"
              />
              <p className="absolute z-10 p-4 py-2 font-medium rounded-lg shadow-lg bg-gray-50/50 backdrop-blur-md top-3 left-3 flex gap-1">
                <FcCalendar className="w-5 h-5" />
                {blog?.createdAt?.split("-").join("/").slice(5, 10)}
              </p>
            </div>
            <div className="mt-5">
              <div className="">
                <p>
                  <b className="text-lg">About {blog?.categoryName}:</b>
                </p>
                {blog?.content?.map((conte, i) => (
                  <div key={i} className="mb-3 sm:text-base text-sm">
                    <p>{conte}</p>
                  </div>
                ))}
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
        <div className="mx-3">
          <h6 className="py-2 text-lg font-semibold">Recent Blogs</h6>
          <hr />
          <div className="py-2">
            {sortedBlogs
              ?.slice(0, 3)

              .map((blog, i) => (
                <Link
                  key={i}
                  className="flex items-start gap-2 border-b-[1px] p-4 cursor-pointer hover:bg-gray-200 duration-300"
                  to={`/blog-details/${blog?._id}`}
                  state={{ blog: blog, categoryBlogs: categoryBlogs }}
                >
                  <img
                    src={blog?.blogImage?.secure_url}
                    alt={blog?.title}
                    className="w-20 h-20"
                  />
                  <div>
                    <h4 className="text-base font-semibold">{blog?.title}</h4>
                    <p className="text-sm font-medium text-gray-500">
                      {blog?.createdAt?.slice(0, 10).split("-").join("/")}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
      <div className="mt-16 space-y-5">
        <h6 className="py-2 mx-3 text-lg font-semibold lg:text-2xl">
          Related category products
        </h6>
        {categoryProducts?.length > 0 ? (
          <Swiper
            loop={true}
            breakpoints={{
              320: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
              // 1260: {
              //   slidesPerView: 3,
              //   spaceBetween: 20,
              // },
            }}
            autoplay={{
              delay: 1200,
              pauseOnMouseEnter: true,
            }}
            modules={[Autoplay]}
          >
            {categoryProducts &&
              categoryProducts?.map((product) => {
                return (
                  <SwiperSlide key={product?._id}>
                    <ProductCard product={product} />
                  </SwiperSlide>
                );
              })}
          </Swiper>
        ) : (
          <p className="font-semibold text-red-600">No product to show</p>
        )}
      </div>
    </div>
  );
};

export default BlogDetail;
