import { memo, useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import Api from "../../Axios/api";
import toast from "react-hot-toast";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";

const Invoice = memo(function Invoice({ order, rend }) {
  const [show, setShow] = useState(false);
  const [paid, setPaid] = useState(0);

  const invoiceRef = useRef(null);
  const user = useSelector((state) => state.reduxSlice.user);
  const handlePrint = () => {
    window.print();
  };

  const valueOnKeyEnter = (e) => {
    if (e.key === "Enter") {
      setPaid(e.target.value);
    }
  };

  const updateOrder = async () => {
    if (!user.role.includes("Admin") || !user.role.includes("superAdmin")) {
      return;
    }
    try {
      let status = "";
      if (+paid === order && order?.price + order && order?.deliveryFee) {
        status = "Full-Paid";
      } else {
        status = "Partial-Paid";
      }
      const res = await Api.patch(`/order/${order && order?._id}`, {
        paidPrice: paid,
        paymentStatus: status,
      });
      if (res.status === 200) {
        toast.success("Order updated successfully");
        setPaid(0);
        rend(1);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (paid > 0) {
      updateOrder();
    }
  }, [paid]);
  return (
    <div className="rounded-md lg:w-[48rem] print:w-[90vw]">
      <div className=" p-8 border rounded-lg shadow-md print:border-none print:shadow-none">
        <div className="lg:text-right print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 px-4 py-2 mt-4 lg:ml-auto font-semibold text-white rounded bg-primary "
          >
            Print Invoice <Icon icon="material-symbols:download" />
          </button>
        </div>

        {/* I want to  need same style print this section */}
        {/* print style start */}
        <div className="print-section" id="print-section" ref={invoiceRef}>
          <div className="flex flex-col lg:flex-row justify-between gap-5 py-5 border-b-2">
            <div className="w-1/2">
              <h1 className="py-2 text-xl font-bold">Bill From</h1>
              <p>Wee Enterprise</p>
              <p>01900000000</p>
              <p>Dhaka,Bangladesh</p>
              <p> Date : {order && order?.createdAt?.slice(0, 10)}</p>
            </div>
            <div className="w-1/2 lg:text-right">
              <h1 className="py-2 text-xl font-bold">Bill To</h1>
              {/* <p>{(upIn ? upIn : order)?.customerData?.name}</p>
              <p>{(upIn ? upIn : order)?.customerData?.mobile}</p> */}

              <div className="py-3 sm:max-w-xl sm:mx-auto">
                <div className="inline-block">
                  <p>{order && order?.name}</p>
                  <p>{order && order?.email}</p>
                  <p>{order && order?.phone}</p>
                  <div className="flex items-center lg:justify-end">
                    <p>{order && order?.area},</p>
                    <p>{order && order?.city}</p>
                  </div>
                  <p>{order && order?.address}</p>
                </div>
              </div>
              <div className="my-5 mb-4">
                <p>Invoice ID: {order && order?._id}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between border-b">
            <div className="space-y-2 flex flex-col justify-start w-full py-2 font-semibold">
              <p
                className={`${
                  order && order?.orderStatus === "Canceled"
                    ? "text-red-600"
                    : "text-black"
                }`}
              >
                Status: {order && order?.orderStatus}{" "}
                {order && order?.cancelationReason !== "" && (
                  <span className="font-normal">
                    [
                    {order && order?.orderStatus === "Canceled"
                      ? order && order?.cancelationReason
                      : ""}
                    ]
                  </span>
                )}
              </p>
              <p>Payment method: {order && order?.paymentMethod}</p>
              <p
                className={`${
                  order && order?.paymentStatus === "DUE"
                    ? "text-red-600"
                    : "text-black"
                }`}
              >
                Payment status: {order && order?.paymentStatus}
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Products</h3>
            <div className="w-[22rem] print:w-[90vw] lg:w-auto overflow-auto">
              <table className="w-full mt-4">
                <thead>
                  <tr>
                    <th className="px-5 text-left"></th>
                    <th className="px-5 text-left">Name</th>
                    <th className="px-5 text-left">SQU</th>
                    <th className="px-5 text-left">Unit price</th>
                    <th className="px-5 text-end">Quantity</th>
                    <th className="px-5 text-end">Price </th>
                  </tr>
                </thead>
                <tbody>
                  {order &&
                    order?.products?.map((product, idx) => (
                      <tr key={idx} className="px-2">
                        <td className="px-5 text-left">
                          <img
                            src={product?.image}
                            className="w-8 h- 8 rounded-md"
                          />
                        </td>
                        <td className="px-5 text-left">{product?.name}</td>
                        <td className="px-5 text-center">{product?.SKU}</td>
                        <td className="px-5 text-center">
                          {product?.price} Tk.
                        </td>
                        <td className="px-5 text-center">
                          {product?.quantity}
                        </td>
                        <td className="px-5 uppercase text-right">
                          {product?.quantity * product?.price} Tk.
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex lg:justify-end  border-t">
            <div>
              <p className="flex items-center gap-2 justify-end my-2 font-bold w-60">
                <span className="">Sub-Total: {order && order?.price}</span>{" "}
                <span className="text-xs">Tk.</span>
              </p>
              <p className="flex items-center gap-2 justify-end my-2 font-bold w-60">
                <span>Shipping Cost: {order && order?.deliveryFee}</span>{" "}
                <span className="text-xs"> Tk.</span>
              </p>
              <div onClick={() => setShow(!show)} className="mt-6 group">
                <div className="relative py-3 sm:max-w-xl sm:mx-auto">
                  <div className="relative flex items-center justify-end px-3 py-2 text-lg font-bold text-right text-black rounded-md cursor-pointer group bg-slate-200 w-60">
                    <span className="mr-2">
                      Grand Total:{" "}
                      {order ? order?.price + order?.deliveryFee : 0}
                    </span>{" "}
                    <span className="text-xs"> Tk.</span>
                    <div className="absolute z-10 px-3 py-2 text-xs text-center text-white bg-black rounded-lg opacity-0 pointer-events-none w-36 group-hover:opacity-100 bottom-full -left-1/2 ml-14">
                      Update? Click here
                      <svg
                        className="absolute text-black h-2 w-full left-0 top-full"
                        x="0px"
                        y="0px"
                        viewBox="0 0 255 255"
                      >
                        <polygon
                          className="fill-current"
                          points="0,0 127.5,127.5 255,0"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {order &&
                order?.paymentStatus &&
                order &&
                order?.paymentStatus !== "Full-Paid" && (
                  <p className="px-3 py-2 text-lg font-bold text-red-600 rounded-md bg-slate-200 mt-5 text-right">
                    {" "}
                    Due:{" "}
                    {order
                      ? order?.price + order?.deliveryFee - order?.paidPrice
                      : 0}
                    <span className="text-xs ml-1"> Tk.</span>
                  </p>
                )}

              {order && order?.paidPrice > 0 && (
                <p className="px-3 py-2 text-lg font-bold rounded-md bg-slate-200 mt-5 text-right">
                  {" "}
                  Paid: {order && order?.paidPrice}
                  <span className="text-xs ml-1"> Tk.</span>
                </p>
              )}

              {show &&
                (user?.role?.includes("Admin") ||
                  user?.role?.includes("superAdmin")) && (
                  <input
                    name="paidPrice"
                    onKeyDown={valueOnKeyEnter}
                    type="number"
                    className="w-full mt-2 h-[40px] border rounded-md px-2 py-1 block"
                    placeholder="Edit Price"
                  />
                )}
            </div>
          </div>
        </div>
        {/* print style end */}
      </div>
    </div>
  );
});

Invoice.propTypes = {
  order: PropTypes.object,
  rend: PropTypes.func,
};

export default Invoice;
