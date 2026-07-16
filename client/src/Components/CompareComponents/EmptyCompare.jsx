import { Link } from "react-router-dom";
import { IoShuffleOutline } from "react-icons/io5";

const EmptyCompare = () => {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-210px)]">
      <div className="flex justify-center items-center flex-col w-full xl:w-1/2 gap-5">
        <div>
          <IoShuffleOutline className="w-40 h-40 text-gray-300" />
        </div>
        <h3 className="text-2xl lg:text-5xl">Compare list is empty.</h3>
        <p className="mb-4 text-center text-gray-500">
          No products added in the compare list. You must add some products to
          compare them. You will find a lot of interesting products on our
          &ldquo;Shop&rdquo; page.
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

export default EmptyCompare;
