import { Link } from "react-router-dom";
import { IoIosHeartEmpty } from "react-icons/io";

const EmptyWishlist = () => {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-210px)]">
      <div className="flex justify-center items-center flex-col w-full xl:w-1/2 gap-5">
        <div>
          <IoIosHeartEmpty className="w-40 h-40 text-gray-300" />
        </div>
        <h3 className="text-2xl lg:text-5xl">This wishlist is empty.</h3>
        <p className="mb-4 text-center text-gray-500">
          You don&apos;t have any products in the wishlist yet. You will find a
          lot of interesting products on our &ldquo;Shop&rdquo; page.
        </p>
        <Link
          to="/shop/:brandName/:categoryName"
          className=" text-white rounded-md bg-btnPrimary px-3 py-2 text-center"
        >
          Return to Shop
        </Link>
      </div>
    </div>
  );
};

export default EmptyWishlist;
