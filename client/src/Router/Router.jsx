import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Homepage/Home";
import LoginAndRegister from "../Pages/Login-Register/LoginAndRegister";
import Shop from "../Pages/ShopPage/Shop";
import Wishlist from "../Pages/Wishlist/Wishlist";
import Compare from "../Pages/Compare/Compare";
import CartPage from "../Pages/CartPage/CartPage";
import Checkout from "../Pages/Checkout/Checkout";
import ProductDetails from "../Pages/ProductDetails/ProductDetails";
import Contact from "../Pages/Contact/Contact";
import Blog from "../Pages/Blog/Blog";
import TermsAndCondition from "../Pages/Terms and Condition/TermsAndCondition";
import Quotation from "../Pages/Quotation/Quotation";
import NotFound from "../Pages/NotFound/NotFound";
import Privacy from "../Pages/Privacy/Privacy";
import Promotions from "../Pages/Promotions/Promotions";
import ShopByBrands from "../Pages/ShopByBrands/ShopByBrands";
import TrackOrder from "../Pages/TrackOrder/TrackOrder";
import DeliveryPolicy from "../Pages/DeliveryPolicy/DeliveryPolicy";
import About from "../Pages/About/About";
import BlogDetail from "../Pages/Blog/BlogDetail";
import AdminLayout from "../Layout/AdminLayout";
import Dashboard from "../Pages/Admin/Dashboard";
import Category from "../Pages/Admin/Category";
import Products from "../Pages/Admin/Products";
import AddProduct from "../Pages/Admin/AddProduct";
import Customers from "../Pages/Admin/Customers";
import Brands from "../Pages/Admin/Brands";
import Orders from "../Pages/Admin/Orders";
import Banners from "../Pages/Admin/Banners";
import EditProduct from "../Pages/Admin/EditProduct";
import AdminBlog from "../Pages/Admin/AdminBlog";
import AddBlog from "../Pages/Admin/AddBlog";
import SingleOrder from "../Pages/Admin/SingleOrder";

import ThankYou from "../Pages/Complete-Order/Thank";
import AdminRoutes from "./AdminRoute";
import Customer from "../Pages/Customer/Customer";
import PrivateRoutes from "./PrivateRoutes";

import Categories from "../Pages/Categories/Categories";
import ShippingListAndCost from "../Pages/Admin/ShippingListAndCost";

import PaymentSuccess from "../Pages/Payment/PaymentSucc";
import PaymentFail from "../Pages/Payment/PaymentFail";
import PaymentCan from "../Pages/Payment/PaymentCan";
import Facebook from "../Shared/Footer/components/social/Facebook";
import Youtube from "../Shared/Footer/components/social/Youtube";
import Twitter from "../Shared/Footer/components/social/Twitter";
import Instagram from "../Shared/Footer/components/social/Instagram";
import Whatsapp from "../Shared/Footer/components/social/Whatsapp";
import Google from "../Shared/Footer/components/social/Google";

import MyAccount from "../Pages/My account/MyAccount";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login/*",
        element: <LoginAndRegister />,
      },
      {
        path: "/shop/:brandName/:categoryName",
        element: <Shop />,
      },
      {
        path: "/compare",
        element: <Compare />,
      },
      {
        path: "/customer/*",
        element: (
          <PrivateRoutes>
            <Customer />
          </PrivateRoutes>
        ),
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
      {
        path: "/thank-you/:id",
        element: <ThankYou />,
      },
      {
        path: "/product-details/:brandName/:categoryName/:productName",
        element: <ProductDetails />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
      {
        path: "/blog/*",
        element: <Blog />,
      },
      {
        path: "/blog-details/:id",
        element: <BlogDetail />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/quotation",
        element: <Quotation />,
      },
      {
        path: "/delivery-policy",
        element: <DeliveryPolicy />,
      },
      {
        path: "/privacy",
        element: <Privacy />,
      },
      {
        path: "/promotions",
        element: <Promotions />,
      },
      {
        path: "/brands",
        element: <ShopByBrands />,
      },
      {
        path: "/track-order/*",
        element: (
          <PrivateRoutes>
            <TrackOrder />
          </PrivateRoutes>
        ),
      },
      {
        path: "/facebook",
        element: <Facebook />,
      },
      {
        path: "/youtube",
        element: <Youtube />,
      },
      {
        path: "/twitter",
        element: <Twitter />,
      },
      {
        path: "/instagram",
        element: <Instagram />,
      },
      {
        path: "/whatsapp",
        element: <Whatsapp />,
      },
      {
        path: "/google",
        element: <Google />,
      },
      {
        path: "/my-account",
        element: <MyAccount />,
      },
      {
        path: "/terms-and-condition",
        element: <TermsAndCondition />,
      },
      { path: "/ssl-payment/success/*", element: <PaymentSuccess /> },
      { path: "/ssl-payment/fail/*", element: <PaymentFail /> },
      { path: "/ssl-payment/cancel/*", element: <PaymentCan /> },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <AdminLayout />
      // <AdminRoutes>
      //   <AdminLayout />{" "}
      // </AdminRoutes>
    ),
    children: [
      {
        path: "/admin",
        element: <Dashboard />,
      },
      {
        path: "/admin/brands",
        element: <Brands />,
      },
      {
        path: "/admin/category",
        element: <Category />,
      },
      {
        path: "/admin/products/:brandName/:categoryName",
        element: <Products />,
      },
      {
        path: "/admin/add-product",
        element: <AddProduct />,
      },
      {
        path: "/admin/products/edit/:brandName/:categoryName/:productName",
        element: <EditProduct />,
      },
      {
        path: "/admin/customers",
        element: <Customers />,
      },
      {
        path: "/admin/orders",
        element: <Orders />,
      },
      {
        path: "/admin/orders/:id/:email",
        element: <SingleOrder />,
      },
      {
        path: "/admin/banners",
        element: <Banners />,
      },
      {
        path: "/admin/blog",
        element: <AdminBlog />,
      },
      {
        path: "/admin/blog/add-blog",
        element: <AddBlog />,
      },
      {
        path: "/admin/shipping",
        element: <ShippingListAndCost />,
      },
    ],
  },
]);

export default router;
