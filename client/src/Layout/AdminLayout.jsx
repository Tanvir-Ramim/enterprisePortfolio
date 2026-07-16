import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Admin/Sidebar";
import AdminHeader from "../Components/Admin/AdminHeader";


const AdminLayout = () => {

  return (
    <div className="flex gap-10">
      <Sidebar />
      <div className="mt-12 print:ml-0 container mx-auto">
        <AdminHeader />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
