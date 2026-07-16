import { useEffect, useState } from "react";
import Api from "../../Axios/api";
import { FaEdit } from "react-icons/fa";
import { ImEye } from "react-icons/im";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [value, setValue] = useState("");
  const [show, setShow] = useState({ show: false, index: "" });

  const getCustomers = async () => {
    try {
      const res = await Api.get(`/user?query=${searchValue}&purchase=${value}`);
      setCustomers(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // delete order
  const deleteCustomers = async () => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this orders?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/user`, {
        data: { idList: selectedCustomer },
      });
      if (res.status === 200) {
        const filt = customers.filter(
          (item) => !selectedCustomer.includes(item._id)
        );
        setCustomers(filt);
        toast.success("Orders deleted successfully");
        setSelectedCustomer([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // selected orders
  const selectedCustomers = (e) => {
    const selectedValue = e.target.value;
    setSelectedCustomer((prevSelected) => {
      if (prevSelected.includes(selectedValue)) {
        // If already selected, remove it
        return prevSelected.filter((item) => item !== selectedValue);
      } else {
        // If not selected, add it
        return [...prevSelected, selectedValue];
      }
    });
  };

  // update role
  const updateRole = async (_id, role) => {
    try {
      const res = await Api.patch(`/user/${_id}/${role}`);
      if (res.status === 200) {
        toast.success("Role updated successfully");
        getCustomers();
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCustomers();
  }, [searchValue, value]);
  return (
    <div className="container mt-10">
      <div
        onClick={() => setSearchValue("")}
        className="space-y-3 font-semibold"
      >
        <p onClick={() => setValue(">")} className="cursor-pointer">
          <span className="bg-green-400 w-16 h-16 rounded-md text-green-400 mr-3">
            ---
          </span>
          Purchase {">"} 5
        </p>
        <p onClick={() => setValue("<")} className="cursor-pointer">
          <span className="bg-sky-300 w-16 h-16 rounded-md text-sky-300 mr-3">
            ---
          </span>
          Purchase {"<"} 5
        </p>
        <p onClick={() => setValue("0")} className="cursor-pointer">
          <span className="bg-red-200 w-16 h-16 rounded-md text-red-200 mr-3">
            ---
          </span>
          Purchase = 0
        </p>
      </div>
      <input
        type="search"
        onChange={(e) => (setSearchValue(e.target.value), setValue(""))}
        className="outline-none border-[1px] w-full mt-5 p-3 rounded-md"
        placeholder="Search customers..."
      />
      <p className="mt-5">Total customers: {customers?.length}</p>
      {selectedCustomer?.length > 0 && (
        <div className="mt-5">
          {selectedCustomer.length > 0 && (
            <button
              onClick={deleteCustomers}
              className="py-3 mb-3 font-medium text-white duration-300 bg-red-600 rounded-md hover:bg-red-800 px-7"
            >
              Delete {selectedCustomer.length}{" "}
              <span>{selectedCustomer.length > 1 ? "items" : "item"}</span>
            </button>
          )}
        </div>
      )}
      <div className="mt-5 w-[80vw] overflow-auto">
        {customers?.length > 0 ? (
          <table className="w-full ">
            <thead className="border-b-[1px] ">
              <tr className="rounded-md">
                <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                  Delete
                </td>
                <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                  Customer Info
                </td>
                <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                  Purchase count
                </td>
                <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                  Role
                </td>
                <td className="px-2 py-4 font-semibold text-center w-[351.06px]">
                  Update role
                </td>
              </tr>
            </thead>
            <tbody>
              {customers?.map((item, idx) => (
                <tr
                  key={idx}
                  className={
                    item.orderCount >= 5
                      ? "bg-green-400"
                      : item.orderCount === 0
                      ? "bg-red-200"
                      : "bg-sky-200"
                  }
                >
                  <td className="px-2 py-4 border-r-[1px]">
                    <div className="flex items-center justify-center mx-auto">
                      <input
                        type="checkbox"
                        name={item?._id}
                        value={item?._id}
                        checked={selectedCustomer.includes(item?._id)}
                        onChange={selectedCustomers}
                        className="w-5 h-5 cursor-pointer"
                      />
                    </div>
                  </td>

                  <td className="px-2 py-4 border-r-[1px]">
                    <div className="flex flex-col items-center justify-center">
                      <p>{item?.name}</p>
                      <p>{item?.email}</p>
                      <p>{item?.phone}</p>
                      <p className="flex items-start gap-1">
                        <span>{item?.address},</span>
                        <span>{item?.city},</span>
                        <span>{item?.area}</span>
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-2 border-r-[1px]">
                    <div className="flex items-center justify-center gap-5">
                      <p className="text-lg font-medium">{item?.orderCount}</p>
                      <Link
                        to={{ pathname: "/admin/orders" }}
                        state={{ email: item?.email }}
                      >
                        <ImEye className="w-6 h-6 cursor-pointer" />
                      </Link>
                    </div>
                  </td>
                  <td className="py-4 px-2 border-r-[1px]">
                    <div className="flex items-center justify-center">
                      {item?.role}
                    </div>
                  </td>
                  <td className="px-2 py-4 w-[351.06px]">
                    <div className="flex flex-col items-center justify-center gap-3 mx-auto">
                      {show.index !== item?._id && (
                        <FaEdit
                          onClick={() =>
                            setShow({ show: true, index: item?._id })
                          }
                          className="w-5 h-5 cursor-pointer"
                        />
                      )}

                      {show.show && show.index === item._id && (
                        <div className="w-full font-bold flex items-center justify-center flex-col gap-4">
                          <p
                            onClick={() => {
                              setShow({ show: false, index: "" });
                              updateRole(item._id, "Admin");
                            }}
                            className="shadow-lg bg-gray backdrop-blur-md px-4 py-2 rounded-md cursor-pointer hover:bg-gray-50 duration-300"
                          >
                            Admin
                          </p>
                          <p
                            onClick={() => {
                              setShow({ show: false, index: "" });
                              updateRole(item._id, "superAdmin");
                            }}
                            className="shadow-lg bg-gray backdrop-blur-md px-4 py-2 rounded-md cursor-pointer hover:bg-gray-50 duration-300"
                          >
                            Super Admin{" "}
                          </p>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-red-600 mt-5 font-semibold">No customer to show</p>
        )}
      </div>
    </div>
  );
};

export default Customers;
