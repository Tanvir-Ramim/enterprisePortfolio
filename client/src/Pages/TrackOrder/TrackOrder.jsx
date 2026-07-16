import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import useTitle from "../../Hooks/useTitle";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import Api from "../../Axios/api";
import orderPlaced from "../../assets/images/shopping-cart.png";
import orderProcessing from "../../assets/images/order-processing.png";
import orderShipped from "../../assets/images/order-shipped.png";
import orderDelivered from "../../assets/images/delivered.png";
import orderCanceled from "../../assets/images/cancel.png";
import pathao from "../../assets/icons/Pathao-logo.jpg";
import steadFast from "../../assets/icons/stead-fast.jpeg";

const TrackOrder = () => {
  const [inv, setInv] = useState({});
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useSelector((state) => state.reduxSlice.user._id);
  const email = useSelector((state) => state.reduxSlice.user.email);
  useTitle(`${pathname}`);

  let renderIndex = 1;
  //####### send Data#################
  const trackOrder = async () => {
    try {
      if (!user || user?.length < 24) {
        return;
      }
      const res = await Api.get(`/order/track/${user}/${email}`);
      setInv(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log(inv);
  const order_status = [
    {
      title: "Order-Placed",
      des: "Your order has been placed",
      img: orderPlaced,
    },
    {
      title: "Processing",
      des: "Order is in process",
      img: orderProcessing,
    },
    {
      title: "Shipped",
      des: "Your order has been shipped",
      img: orderShipped,
    },
    {
      title: "Pathao",
      des: "Your order is being delivered by Pathao",
      img: pathao,
    },
    {
      title: "Steadfast",
      des: "Your order is being delivered by Steadfast",
      img: steadFast,
    },
    {
      title: "Delivered",
      des: "Your order has been delivered",
      img: orderDelivered,
    },
    {
      title: "Canceled",
      des: "Your order has been canceled",
      img: orderCanceled,
    },
  ];
  // console.log(inv?.orderStatus);
  //#### effect##################
  useEffect(() => {
    navigate(`/track-order/${user}`);
    trackOrder();
  }, []);

  return (
    <div className="container mx-auto mt-5">
      <VerticalTimeline>
        {order_status
          ?.slice(
            0,
            order_status?.findIndex((i) => i?.title === inv?.orderStatus) + 1
          )
          ?.map((status, idx) =>
            // Check if inv?.orderStatus is "Steadfast" or "Pathao" or "Delivered" or "Canceled" and skip rendering accordingly
            (status?.title === "Pathao" && inv?.orderStatus === "Steadfast") ||
            (status?.title === "Steadfast" && inv?.orderStatus === "Pathao") ||
            (status?.title === "Delivered" &&
              inv?.orderStatus === "Canceled") ||
            (status?.title === "Canceled" &&
              inv?.orderStatus === "Delivered") ? null : (
              <VerticalTimelineElement
                key={idx}
                className={`vertical-timeline-element--work relative`}
                contentStyle={{
                  background:
                    status?.title === inv?.orderStatus
                      ? "rgb(33, 150, 243)"
                      : inv?.orderStatus === "Canceled"
                      ? "rgb(239 68 68)"
                      : "",
                  color:
                    status?.title === inv?.orderStatus ||
                    inv?.orderStatus === "Canceled"
                      ? "#fff"
                      : "",
                }}
                contentArrowStyle={{
                  borderRight:
                    status?.title === inv?.orderStatus &&
                    "7px solid  rgb(33, 150, 243)",
                }}
                iconStyle={{
                  background:
                    status?.title === inv?.orderStatus
                      ? "rgb(33, 150, 243)"
                      : "#fff",
                  color: status?.title === inv?.orderStatus ? "#fff" : "",
                  fontWeight: "600",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                icon={renderIndex++}
                date={
                  status?.title === inv?.orderStatus &&
                  new Date(inv?.updatedAt).toLocaleString()
                }
                dateClassName="text-black"
              >
                <img
                  src={status?.img}
                  alt="order status img"
                  className="w-16 bg-white p-2 rounded-md"
                />
                <div className="mt-5">
                  <h3 className="vertical-timeline-element-title font-semibold text-lg">
                    {status?.title}
                  </h3>
                  <p>{status?.des}</p>
                  {<p></p>}
                </div>
              </VerticalTimelineElement>
            )
          )}
      </VerticalTimeline>
    </div>
  );
};

export default TrackOrder;
