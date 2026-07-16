import PropTypes from "prop-types";
import { FcCalendar } from "react-icons/fc";

const BlogCard = ({ blog }) => {
  return (
    <div className="container relative mx-auto group ">
      <div className="group-hover:border-primary border-[1px] border-transparent rounded-md shadow-lg sm:h-[618px]">
        <div>
          <div className="lg:w-full lg:h-[24rem] overflow-hidden rounded-md">
            <img
              src={blog?.blogImage?.secure_url}
              alt={blog?.title}
              loading="lazy"
              className="duration-300 rounded-t-lg lg:w-full lg:h-full group-hover:scale-110"
            />
          </div>
          <div className="relative w-1/2 px-3 py-1 mx-auto -mt-3 rounded-lg sm:-mt-4 bg-primary">
            <p className="text-xs font-semibold text-center text-white sm:text-sm">
              {blog?.categoryName}
            </p>
          </div>
        </div>
        <div className="p-5 space-y-3">
          <h3 className="text-xl font-semibold text-center">{blog.title}</h3>
          <p className="text-center">By {blog?.author}</p>
          <div className="text-sm text-center text-gray-500 line-clamp-2">
            {blog?.content?.slice(0, 1).map((content, i) => (
              <div key={i} className="space-y-2">
                <p className="line-clamp-2">{content}</p>
              </div>
            ))}
          </div>
          <p className="text-sm font-bold text-center text-primary lg:text-base">
            Continue Reading{" "}
            <span className="invisible group-hover:visible">...</span>
          </p>
        </div>

        <p className="absolute px-4 py-2 rounded-lg shadow-lg bg-gray-50/50 backdrop-blur-md top-3 left-3 font-medium flex  gap-1">
          <FcCalendar className="w-5 h-5" />
          {blog?.createdAt?.split("-").join("/").slice(5, 10)}
        </p>
      </div>
    </div>
  );
};
BlogCard.propTypes = {
  blog: PropTypes.object,
};
export default BlogCard;
