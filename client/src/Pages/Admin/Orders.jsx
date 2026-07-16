import { useEffect, useState } from "react";
import Api from "../../Axios/api";
import { FaEdit } from "react-icons/fa";
import pathao from "../../assets/icons/Pathao-logo.jpg";
import steadFast from "../../assets/icons/stead-fast.jpeg";
import toast from "react-hot-toast";
import { BiReset } from "react-icons/bi";
import { FaHandPointLeft, FaHandPointRight } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import { useThrottle } from "use-throttle";
import "react-calendar/dist/Calendar.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrders] = useState([]);
  const [pagi, setPagi] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [arr, setArr] = useState([1]);
  const [searchValue, setSearchValue] = useState("");
  const throttledText = useThrottle(searchValue, 1500);
  const [value, onChange] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  // console.log(value);
  // Access state and pathname

  const email = location.state?.email || "";

  const newArr = Array.from(new Set(arr));

  const getOrders = async (ab) => {
    try {
      let mx;
      if (throttledText === "" && ab !== "") {
        mx = ab;
      } else if (!ab) {
        mx = throttledText;
      } else {
        mx = throttledText;
      }

      const res = await Api.get(
        `/order/search?query=${mx}&page=${page}&limit=${limit}&date=${value}`
      );
      const { docs, ...paginationData } = res.data.data;
      setOrders(docs.reverse());
      setPagi(paginationData);
    } catch (error) {
      console.error(error);
    }
  };

  // selected orders
  const selectedOrders = (e) => {
    const selectedValue = e.target.value;
    setSelectedOrders((prevSelected) => {
      if (prevSelected.includes(selectedValue)) {
        // If already selected, remove it
        return prevSelected.filter((item) => item !== selectedValue);
      } else {
        // If not selected, add it
        return [...prevSelected, selectedValue];
      }
    });
  };

  // delete order
  const deleteOrders = async () => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this orders?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/order/order-list`, {
        data: { idList: selectedOrder },
      });
      if (res.status === 200) {
        const filt = orders.filter((item) => !selectedOrder.includes(item._id));
        setOrders(filt);
        toast.success("Orders deleted successfully");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getOrders(email);
  }, [email, page, limit, value, throttledText]);

  // console.log(value);
  return (
    <div className="container mx-auto mt-10">
      <div>
        <div className="flex justify-between">
          <div>
            <h6 className="font-semibold">Filter by date</h6>
            <Calendar
              onChange={onChange}
              value={value}
              className="mt-3 w-3/4 font-semibold rounded-md shadow-lg border-none"
            />
          </div>

          <div className="relative h-auto py-3 bg-white rounded-md shadow-lg w-96">
            <div className="flex items-center justify-between p-4">
              <FaHandPointLeft
                onClick={() => {
                  setPage(pagi?.prevPage === null ? 1 : pagi?.prevPage);
                }}
                className="w-6 h-6 cursor-pointer"
              />
              <div className="space-y-3">
                {/* limit */}
                <div className="space-x-3">
                  <label htmlFor="limit" className="font-semibold">
                    Limit:
                  </label>
                  <select
                    name="limit"
                    defaultValue={limit}
                    className="outline-none border-[1px] rounded-md px-2"
                    onChange={(e) => setLimit(e.target.value)}
                  >
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              </div>

              <FaHandPointRight
                onClick={() => {
                  setPage(pagi?.nextPage);
                  if (!pagi?.hasNextPage) return;
                  setArr([...arr, pagi?.nextPage]);
                }}
                className="w-6 h-6 cursor-pointer"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 px-3">
              {newArr?.map((arr, i) => (
                <p
                  onClick={() => setPage(arr)}
                  key={i}
                  className={`px-4 py-2 font-semibold rounded-full shadow-lg cursor-pointer ${
                    page === i + 1 ? "bg-cyan-500 text-white" : "bg-gray-200"
                  }`}
                >
                  {arr}
                </p>
              ))}
            </div>
            <div
              onClick={() => {
                setPage(1);
                setLimit(10);
                onChange("");
              }}
              className="flex justify-end pt-3 pr-3"
            >
              <BiReset className="w-6 h-6 text-gray-700 rounded-full shadow-lg cursor-pointer bg-cyan-400" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 mt-5">
          <input
            type="search"
            onChange={(e) => (setSearchValue(e.target.value), onChange(""))}
            className="outline-none border-[1px] w-full p-3 rounded-md"
            placeholder="Search orders by (phone,email,status)"
          />
        </div>
        <p className="mt-5">Total orders: {pagi?.totalDocs}</p>
        {selectedOrder?.length > 0 && (
          <div className="mt-5">
            {selectedOrder.length > 0 && (
              <button
                onClick={deleteOrders}
                className="py-3 mb-3 font-medium text-white duration-300 bg-red-600 rounded-md hover:bg-red-800 px-7"
              >
                Delete {selectedOrder.length}{" "}
                <span>{selectedOrder.length > 1 ? "items" : "item"}</span>
              </button>
            )}
          </div>
        )}
        <div className="w-full overflow-auto">
          {orders?.length > 0 ? (
            <table className="w-full mt-5">
              <thead className="border-b-[1px] ">
                <tr className="rounded-md">
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Delete
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Product
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Customer Info
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Total products
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Price
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Date
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Status
                  </td>
                  <td className="px-2 py-4 border-r-[1px] font-semibold text-center">
                    Method
                  </td>
                  <td className="px-2 py-4 font-semibold text-center">
                    Update
                  </td>
                </tr>
              </thead>
              <tbody className="">
                {orders?.map((item, idx) => (
                  <tr key={idx} className="border-b-[1px]">
                    <td className="px-2 py-4 border-r-[1px]">
                      <div className="flex items-center justify-center mx-auto">
                        <input
                          type="checkbox"
                          name={item?._id}
                          value={item?._id}
                          checked={selectedOrder.includes(item?._id)}
                          onChange={selectedOrders}
                          className="w-5 h-5 cursor-pointer"
                        />
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r-[1px]">
                      <div className="flex flex-col gap-3">
                        {item?.products?.map((product) => (
                          <div key={product._id} className="flex gap-3">
                            <img
                              src={product?.image}
                              alt="image"
                              className="w-16 h-20 rounded-md"
                            />
                            <div className="text-sm">
                              <p>
                                <span className="font-semibold">Name:</span>{" "}
                                {product?.name}
                              </p>
                              <p>
                                <span className="font-semibold">Quantity:</span>{" "}
                                {product?.quantity}
                              </p>
                              <p>
                                <span className="font-semibold">Price:</span>{" "}
                                Tk. {product?.price} x {product?.quantity}
                              </p>
                              <p>
                                <span className="font-semibold">Discount:</span>{" "}
                                Tk. {product?.discount} x {product?.quantity}
                              </p>
                            </div>
                          </div>
                        ))}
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
                      <div className="flex items-center justify-center">
                        {item?.quantity}
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r-[1px]">
                      <div className="">
                        <div className=" bg-emerald-300 mt-2 p-2 rounded-md shadow-xl">
                          <p>Offer: {item?.priceInfo?.offerPrice} Tk.</p>
                          <p>Ship: {item?.priceInfo?.shippingCost} Tk.</p>
                          <p>Total: {item?.priceInfo?.totalCost} Tk.</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r-[1px]">
                      <div className="flex items-center justify-center text-sm">
                        {item?.createdAt.slice(0, 10)}
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r-[1px]">
                      <div
                        className={`flex justify-center flex-col text-sm gap-3`}
                      >
                        <div className="flex items-center gap-3">
                          <p>Payment:</p>
                          <div
                            className={`${
                              item?.paymentStatus === "DUE"
                                ? "bg-rose-600 "
                                : item?.paymentStatus === "Partial-Paid"
                                ? "bg-emerald-500"
                                : "bg-green-600"
                            } text-white font-semibold py-2 px-7 rounded-md w-44`}
                          >
                            <p className="text-center">{item?.paymentStatus}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <p>Order:</p>
                          <div
                            className={`${
                              item?.orderStatus === "Canceled"
                                ? "bg-red-700 "
                                : item?.orderStatus === "Processing"
                                ? "bg-yellow-500"
                                : item?.orderStatus === "Shipped"
                                ? "bg-cyan-800"
                                : item?.orderStatus === "Delivered"
                                ? "bg-green-700"
                                : item?.orderStatus === "Order-Placed"
                                ? "bg-lime-600"
                                : item?.orderStatus === "Pathao"
                                ? "bg-[#E83D3C]"
                                : "bg-teal-500"
                            } text-white font-semibold py-2 px-7 rounded-md w-44 ml-6`}
                          >
                            <p className="text-center">{item?.orderStatus}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-4 border-r-[1px]">
                      <div
                        className={`${
                          item?.paymentMethod === "Cash-On-Delivery"
                            ? "bg-slate-600"
                            : "bg-yellow-500"
                        } flex items-center justify-center text-sm text-white font-semibold p-2 rounded-md`}
                      >
                        <p className="text-center">{item?.paymentMethod}</p>
                      </div>
                    </td>
                    <td
                      onClick={() =>
                        navigate(`/admin/orders/${item?._id}/${item?.email}`)
                      }
                      className="px-2 py-4 cursor-pointer"
                    >
                      <div className="flex flex-col items-center justify-center gap-3 mx-auto">
                        <FaEdit className="w-5 h-5" />
                        <img src={pathao} alt="pathao" className="h-10 w-20" />
                        <img
                          src={steadFast}
                          alt="steadFast"
                          className="h-16 w-20"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-red-600 font-semibold mt-5">
              No current orders to show, select a previous date or search to see
              previous orders.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
