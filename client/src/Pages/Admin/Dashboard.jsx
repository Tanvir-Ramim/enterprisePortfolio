import productIcon2 from "../../assets/icons/cubes2.png";
import { FaRegListAlt, FaEdit } from "react-icons/fa";
import verifiedCustomers from "../../assets/icons/validation.png";
import guestCustomers from "../../assets/icons/guests.png";

import { ResponsiveBar } from "@nivo/bar";
import Api from "../../Axios/api";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import pathao from "../../assets/icons/Pathao-logo.jpg";
import steadFast from "../../assets/icons/stead-fast.jpeg";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [info, setInfo] = useState([]);
  const [sale, setSale] = useState([]);
  const [year, setYear] = useState(
    new Date().toLocaleDateString().split("/")[2]
  );
  const [selectedOrder, setSelectedOrders] = useState([]);

  const navigate = useNavigate();

  // info dash
  const dashInfo = async () => {
    try {
      const res = await Api.get(`/dash`);
      setInfo(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  // sale count
  const saleInfo = async (bb) => {
    try {
      const res = await Api.get(`/dash/sale?year=${bb || year}`);
      setSale(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  // latest orders

  const getOrders = async () => {
    try {
      const res = await Api.get(`/order/search?query=last_two`);
      setOrders(res.data.data.docs.reverse());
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
        "Are you sure you want to delete these orders?"
      );
      if (!confirm) return;
      const res = await Api.delete(`/order/order-list`, {
        data: { idList: selectedOrder },
      });
      if (res.status === 200) {
        const filt = orders.filter((item) => !selectedOrder.includes(item._id));
        setOrders(filt);
        toast.success("Orders deleted successfully");
        getOrders();
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    dashInfo();
    getOrders();
    saleInfo();
  }, []);
  //

  const handleSend = () => {
    saleInfo(year);
  };
  return (
    <div className="container mx-auto mt-10">
      <div className="flex flex-wrap items-center gap-5">
        <div className="flex p-5 rounded-md shadow-lg w-[27rem] justify-between items-center bg-gray-100">
          <div className="space-y-3">
            <p className="text-xl font-semibold">Total Products</p>
            <p className="text-lg font-semibold">{info?.product}</p>
          </div>
          <div className="rounded-md bg-gradient-to-tl from-purple-700 to-pink-500">
            <img src={productIcon2} alt="icon" className="h-32 p-5 w-36" />
          </div>
        </div>
        <div className="flex p-5 rounded-md shadow-lg w-[27rem] justify-between items-center bg-gray-100">
          <div className="space-y-3">
            <p className="text-xl font-semibold">Total Orders</p>
            <p className="text-lg font-semibold">{info?.order}</p>
          </div>
          <div className="rounded-md bg-gradient-to-tl from-purple-700 to-pink-500">
            <FaRegListAlt className="h-32 p-5 text-white w-36" />
          </div>
        </div>
        <div className="flex p-5 rounded-md shadow-lg w-[27rem] justify-between items-center bg-gray-100">
          <div className="space-y-3">
            <p className="text-xl font-semibold">
              Verified <br /> Customers
            </p>
            <p className="text-lg font-semibold">{info?.active}</p>
          </div>
          <div className="rounded-md bg-gradient-to-tl from-purple-700 to-pink-500">
            <img src={verifiedCustomers} alt="icon" className="h-32 p-5 w-36" />
          </div>
        </div>
        <div className="flex p-5 rounded-md shadow-lg w-[27rem] justify-between items-center bg-gray-100">
          <div className="space-y-3">
            <p className="text-xl font-semibold">
              Guest <br /> Customers
            </p>
            <p className="text-lg font-semibold">{info?.guest}</p>
          </div>
          <div className="rounded-md bg-gradient-to-tl from-purple-700 to-pink-500">
            <img src={guestCustomers} alt="icon" className="h-32 p-5 w-36" />
          </div>
        </div>
      </div>
      {/* orders */}

      <div>
        <h3 className="mt-10 text-2xl font-semibold">
          Recent orders{" "}
          <span className="text-sm font-normal">(last 2 days)</span>
        </h3>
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
        {/* last 2 days orders */}
        <div className="overflow-auto">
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
                          checked={selectedOrder?.includes(item?._id)}
                          onChange={selectedOrders}
                          className="w-5 h-5 cursor-pointer"
                        />
                      </div>
                    </td>
                    <td className="py-4 px-2 border-r-[1px]">
                      <div className="flex flex-col gap-3">
                        {item?.products?.map((product) => (
                          <div key={product?._id} className="flex gap-3">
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
                      <div className="flex items-center justify-center">
                        Tk. {item?.price}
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
                            } text-white font-semibold py-2 px-7 rounded-md`}
                          >
                            <p>{item?.paymentStatus}</p>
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
                            } text-white font-semibold py-2 px-7 rounded-md`}
                          >
                            <p>{item?.orderStatus}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-4 border-r-[1px]">
                      <div className="flex items-center justify-center text-sm">
                        {item?.paymentMethod}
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
            <p className="text-red-600 font-semibold mt-5">No orders to show</p>
          )}
        </div>
      </div>

      {/* line chart */}
      <div className="w-full h-[30rem]">
        <div className=" flex  items-center mt-10 px-6 ">
          <h3 className="text-2xl font-semibold">Sales chart</h3>
          <input
            name="year"
            type="text"
            placeholder="2024"
            onChange={(e) => setYear(e.target.value)}
            defaultValue={new Date().toLocaleDateString().split("/")[2]}
            className=" h-10 mx-2 rounded-md text-center"
          />
          <button onClick={() => handleSend()}>Click</button>
        </div>
        <ResponsiveBar
          data={sale}
          keys={["sale"]}
          theme={{
            axis: {
              legend: {
                text: {
                  fontSize: "18px",
                  fontWeight: "bold",
                },
              },
            },
          }}
          indexBy="month"
          margin={{ top: 50, right: 130, bottom: 80, left: 60 }}
          padding={0.3}
          valueScale={{ type: "linear" }}
          indexScale={{ type: "band", round: true }}
          colors={{ scheme: "nivo" }}
          defs={[
            {
              id: "dots",
              type: "patternDots",
              background: "inherit",
              color: "#38bcb2",
              size: 4,
              padding: 1,
              stagger: true,
            },
            {
              id: "lines",
              type: "patternLines",
              background: "inherit",
              color: "#eed312",
              rotation: -45,
              lineWidth: 6,
              spacing: 10,
            },
          ]}
          borderColor={{
            from: "color",
            modifiers: [["darker", 1.6]],
          }}
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: "Months",
            legendPosition: "middle",
            legendOffset: 32,
            truncateTickAt: 0,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: "Sales",
            legendPosition: "middle",
            legendOffset: -40,
            truncateTickAt: 0,
          }}
          labelSkipWidth={12}
          labelSkipHeight={12}
          labelTextColor={{
            from: "color",
            modifiers: [["darker", 1.6]],
          }}
          role="application"
          ariaLabel="Nivo bar chart demo"
          barAriaLabel={(e) =>
            e.id + ": " + e.formattedValue + " in country: " + e.indexValue
          }
        />
      </div>
    </div>
  );
};

export default Dashboard;
