import { Link, NavLink, useLocation } from "react-router-dom";
import { MdOutlineDashboard, MdOutlineLocalShipping } from "react-icons/md";
import { TbCategoryPlus } from "react-icons/tb";
import { IoAddCircleOutline } from "react-icons/io5";
import { FaUsers, FaRegListAlt, FaRegImage } from "react-icons/fa";
import { ImBlog } from "react-icons/im";
import productIcon from "../../assets/icons/cubes.png";

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-white shadow-lg print:hidden w-72">
      <div className="px-12 py-5">
        <Link to="/" className="hidden text-2xl lg:block">
          Wee Enterprise
        </Link>
      </div>
      <hr />
      {/* nav */}
      <nav className="py-6 px-2 space-y-5 overflow-auto">
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
          end
        >
          <div className="bg-white p-2 rounded-md shadow-lg border-[1px]">
            <MdOutlineDashboard className="text-black" />
          </div>
          <p className="font-semibold">Dashboard</p>
        </NavLink>
        <NavLink
          to="/admin/brands"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="bg-white p-2 rounded-md shadow-lg border-[1px]">
            <FaUsers className="text-black" />
          </div>
          <p className="font-semibold">Brands</p>
        </NavLink>
        <NavLink
          to="/admin/category"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="bg-white p-2 rounded-md shadow-lg border-[1px]">
            <TbCategoryPlus className="text-black" />
          </div>
          <p className="font-semibold">Category</p>
        </NavLink>
        <NavLink
          to="/admin/add-product"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="bg-white p-2 rounded-md shadow-lg border-[1px]">
            <IoAddCircleOutline className="text-black" />
          </div>
          <p className="font-semibold">Add products</p>
        </NavLink>
        <NavLink
          to="/admin/products/:brandName/:categoryName"
          className={({ isActive }) =>
            isActive || pathname.slice(0, 15) === "/admin/products"
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md  bg-white">
            <img src={productIcon} className="h-4 w-4" />
          </div>
          <p className="font-semibold">All products</p>
        </NavLink>
        <NavLink
          to="/admin/customers"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md bg-white">
            <FaUsers className="text-black" />
          </div>
          <p className="font-semibold">Customers</p>
        </NavLink>
        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md bg-white">
            <FaRegListAlt className="text-black" />
          </div>
          <p className="font-semibold">Orders</p>
        </NavLink>
        <NavLink
          to="/admin/banners"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md bg-white">
            <FaRegImage className="text-black" />
          </div>
          <p className="font-semibold">Banners</p>
        </NavLink>
        <NavLink
          to="/admin/blog"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md bg-white">
            <ImBlog className="text-black" />
          </div>
          <p className="font-semibold">Blog</p>
        </NavLink>
        <NavLink
          to="/admin/shipping"
          className={({ isActive }) =>
            isActive
              ? "shadow-lg rounded-md border-[1px] flex items-center gap-3 py-2 px-5 from-purple-700 to-pink-500 bg-gradient-to-tl text-white"
              : "flex items-center gap-3 py-2 px-5 bg-white"
          }
        >
          <div className="p-2 rounded-md shadow-md bg-white">
            <MdOutlineLocalShipping className="text-black" />
          </div>
          <p className="font-semibold">Shipping list and cost</p>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
