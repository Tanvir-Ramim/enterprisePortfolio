import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../Components/Breadcrumbs";
import ShopByBrandsComp from "../../Components/ShopByBrands/ShopByBrands";
import useTitle from "../../Hooks/useTitle";

const ShopByBrands = () => {
  const { pathname } = useLocation();
  useTitle("Brands");
  return (
    <div className="container mx-auto mt-5 px-4 md:px-0">
      <div className="mx-3">
        <Breadcrumbs prevPath="" path={pathname} />
      </div>
      <ShopByBrandsComp />
    </div>
  );
};

export default ShopByBrands;
