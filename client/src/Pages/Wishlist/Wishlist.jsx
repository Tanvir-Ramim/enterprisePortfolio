import WishlistComp from "../../Components/WishlistComponents/WishlistComp";
import useTitle from "../../Hooks/useTitle";

const Wishlist = () => {
  useTitle("Wishlist");
  return (
    <div className="container p-4 mx-auto">
      <WishlistComp />
    </div>
  );
};

export default Wishlist;
