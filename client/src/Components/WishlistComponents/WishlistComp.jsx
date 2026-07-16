import { useState } from "react";
import ProductCard from "../ProductCard";
import EmptyWishlist from "./EmptyWishlist";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { deleteWish, rendWish } from "../../Redux/reduxSlice";
const WishlistComp = () => {
  const [ids, setIds] = useState([]);
  // const list = useSelector((state) => state.reduxSlice.wishlist);
  // console.log(list);
  const dispatch = useDispatch();

  const wishList = useSelector((state) => state.reduxSlice.wishlist);

  const productLength = wishList?.length;

  if (productLength < 1) {
    return (
      <div>
        <EmptyWishlist />
      </div>
    );
  }

  // selected products
  const selectedProducts = (id) => {
    setIds((prevSelected) => {
      if (prevSelected.includes(id)) {
        // If already selected, remove it
        return prevSelected.filter((item) => item !== id);
      } else {
        // If not selected, add it
        return [...prevSelected, id];
      }
    });
  };

  return (
    <div>
      <p className="font-medium">YOUR PRODUCTS WISHLIST</p>
      <hr className="mt-3" />
      {/* FILTERS */}
      {ids?.length > 0 && (
        <div className="bg-[#ececec] p-3 flex gap-2 text-sm font-medium">
          <button
            onClick={() => dispatch(rendWish())}
            className="flex gap-1 items-center hover:text-gray-600 duration-300 text-red-600 "
          >
            <span>
              <IoMdClose />
            </span>
            <span className="text-red-600">Remove ALL</span>
          </button>
        </div>
      )}

      {/* WISHLIST PRODUCTS */}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-5">
        {wishList?.map((product) => (
          <div key={product?._id}>
            <div className="flex justify-between mb-2">
              <button
                onClick={() => dispatch(deleteWish({ _id: product?._id }))}
                className="flex gap-1 items-center hover:text-gray-600 duration-300"
              >
                <span>
                  <IoMdClose />
                </span>
                <span>Remove</span>
              </button>
              <input
                onClick={() => selectedProducts(product?._id)}
                type="checkbox"
                className="cursor-pointer"
              />
            </div>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistComp;
