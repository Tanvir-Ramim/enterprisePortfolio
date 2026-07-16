import { useEffect, useState } from "react";
import pathao from "../../assets/icons/Pathao-logo.jpg";
import steadFast from "../../assets/icons/SteadFast-Logo-Black.webp";
import Invoice from "../Invoice/Invoice";
import { useParams } from "react-router-dom";
import Api from "../../Axios/api";
import toast from "react-hot-toast";

const SingleOrder = () => {
  const { id, email } = useParams();
  const [order, setOrder] = useState([]);
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const getSingleOrder = async () => {
    try {
      const res = await Api.get(`/order/${id}/${email}`);
      setOrder(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log(order);
  const updateOrder = async () => {
    try {
      setLoading(true);
      const res = await Api.patch(`/order/${order[0]?._id}`, {
        orderStatus: status,
        cancelationReason: reason,
      });
      if (res.status === 200) {
        toast.success("Order updated successfully");
        getSingleOrder();
        setStatus("");
        setReason("");
        setLoading(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  const valueOnKeyEnter = (e) => {
    if (e.key === "Enter") {
      setNote(e.target.value);
    }
  };

  //   courier service (stead fast)
  const steadFastService = async () => {
    try {
      setLoading(true);
      // Execute both API requests concurrently
      const [res1, res2] = await Promise.all([
        Api.post(`/courier-stead/${order[0]?._id}`, {
          note: note,
        }),
        Api.patch(`/order/${order[0]?._id}`, {
          orderStatus: "Steadfast",
        }),
      ]);
      if (res1.data.data.status === 400) {
        toast.error(
          "Check customer information or service has already been sent"
        );
        setLoading(false);
        return;
      }
      // Check if both requests were successful
      if (res1.status === 200 && res2.status === 200) {
        setLoading(false);
        toast.success("Stead fast service sent successfully");
        setNote("");
        return;
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };
  //   courier service (pathao service)
  const pathaoService = async () => {
    try {
      setLoading(true);
      const res = await Api.get(`/courier-pathao/send/${order[0]?._id}`);
    
      if (res.status === 200) {
        toast.success("Pathao service sent successfully");
        getSingleOrder()
        setLoading(false);
      }
      // else{
      //   toast.error("Something went wrong");
      // }
    } catch (error) {
      for (const [key, value] of Object.entries(
        error.response.data.error.errors
      )) {
        toast.error(`${value[0]}`);
      }
      setLoading(false);
      console.error(error);
    }
  };

  const rend = (i) => {
    if (i === 1) {
      getSingleOrder();
    }
  };
  console.log(order);
  useEffect(() => {
    if (note !== "") {
      steadFastService();
    }
  }, [note]);

  useEffect(() => {
    getSingleOrder();
  }, [id, email]);

  return (
    <div className="mt-10 flex justify-center gap-20 container mx-auto relative">
      <div className="bg-gray-50 shadow-lg rounded-md p-5 w-[30rem] print:hidden">
        <div className="mt-2 space-y-5 text-black">
          <div className="space-y-2">
            <p className="font-bold whitespace-nowrap text-xl"> Order Status</p>
            <select
              name="status"
              onChange={(e) => setStatus(e.target.value)}
              className="font-semibold text-sm outline-none h-10 border rounded-md p-2 uppercase w-full"
            >
              <option value="Order-Placed">Order Placed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Canceled">Canceled</option>
            </select>
          </div>
          {status === "Canceled" && (
            <div className="space-y-2">
              <p className="font-bold uppercase whitespace-nowrap">
                {" "}
                Cancellation Reason
              </p>
              <input
                onChange={(e) => setReason(e.target.value)}
                type="text"
                name="reason"
                required={status === "Canceled" ? true : false}
                className=" w-[220px] h-10 border-[1px] outline-none rounded-md p-2"
              />
            </div>
          )}
          <button
            onClick={updateOrder}
            className="w-full h-10 my-5 text-white font-semibold rounded-md bg-gray-800 hover:bg-gray-900 duration-300 transition-colors uppercase"
          >
            {"Submit status"}
          </button>
        </div>
        <div className="mt-20">
          <h3 className="font-bold whitespace-nowrap text-xl">Courier</h3>
          <div className="space-y-5 mt-5">
            {loading ? (
              <p>Loading...</p>
            ) : (
              <img
                onClick={pathaoService}
                src={pathao}
                alt="pathao"
                className="w-full shadow-lg p-2 rounded-md hover:scale-95 cursor-pointer duration-500"
                title="One click to send pathao"
              />
            )}
            <img
              onClick={() => setShow(!show)}
              src={steadFast}
              alt="stead fast"
              className="w-full shadow-lg p-2 rounded-md hover:scale-95 cursor-pointer duration-500"
              title="One click to send stead fast"
            />
          </div>

          {show && (
            <input
              onKeyDown={valueOnKeyEnter}
              type="text"
              className="mt-10 w-full outline-none border-[1px] p-3 rounded-md"
              placeholder="Note"
            />
          )}
        </div>
      </div>
      {loading && (
        <div className="absolute w-full h-full bg-black/65 z-20 flex justify-center items-center">
          {" "}
          <p className="border-dashed border-8 border-cyan-600  w-20 h-20  rounded-full animate-spin duration-75"></p>
        </div>
      )}
      {order?.map((item, idx) => (
        <div key={idx}>
          <Invoice order={item} rend={rend} />
        </div>
      ))}
    </div>
  );
};

export default SingleOrder;
