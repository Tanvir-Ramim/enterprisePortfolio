import Banner from "../../Components/Home/Banner";
import BestOffers from "../../Components/Home/BestOffers";
import useTitle from "../../Hooks/useTitle";
import CategoryProductsDisplay from "../../Components/Home/CategoryProductsDisplay";
import CategoryProductsDisplayTwo from "../../Components/Home/CategoryProductsDisplayTwo";
import FeatureProducts from "../../Components/Home/FeatureProducts";
import LatestProducts from "../../Components/Home/LatestProducts";
import ShopByBrandSlider from "../../Components/Home/ShopByBrandSlider";

const Home = () => {
  useTitle("Home");
  return (
    <div>
      <Banner />
      <BestOffers />
      <FeatureProducts />
      <LatestProducts />
      <ShopByBrandSlider />
      <CategoryProductsDisplay />
      <CategoryProductsDisplayTwo />
    </div>
  );
};

export default Home;
