import {
  FaInstagram,
  FaRegEnvelope,
  FaSquareFacebook,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import boxes from "../../assets/boxes.png";
import icon1 from "../../assets/icons/touch-screen.png";
import icon2 from "../../assets/icons/order.png";
// import icon3 from "../../assets/icons/tracking.png";
import icon4 from "../../assets/icons/order-delivery.png";
import { useState } from "react";
import useTitle from "../../Hooks/useTitle";

const DeliveryPolicy = () => {
  const [openDropdownIndex, setOpenDropdownIndex] = useState(1);
  useTitle("Delivery Policy");
  return (
    <div className="container flex gap-5 mx-auto mt-5">
      <div className="lg:w-[73rem] w-auto mx-3 space-y-5">
        <div className="flex bg-primary py-5 px-8 rounded-md items-center justify-between  flex-wrap  gap-8">
          <p className="text-2xl font-semibold text-white">Delivery Timeline</p>
          <img
            src={boxes}
            alt="banner"
            loading="lazy"
            width="280"
            height="240"
          />
        </div>

        <div className="md:p-5 px-2 bg-white rounded-md shadow-lg">
          <div className="space-y-5">
            <table
              border="1"
              cellSpacing="1"
              cellPadding="1"
              className="w-full"
            >
              <tbody>
                <tr className="border-b-[1px]">
                  <td className="md:p-5 text-lg font-semibold">Location</td>
                  <td className="p-5 text-lg font-semibold">
                    Delivery Timeline
                  </td>
                </tr>
                <tr className="border-b-[1px]">
                  <td className="md:p-5 text-base">Inside Dhaka</td>
                  <td className="p-5 text-base">
                    1-2 days (After the order is Confirmed)
                  </td>
                </tr>
                <tr>
                  <td className="md:p-5 text-base">Outside Dhaka</td>
                  <td className="p-5 text-base">
                    2-5 days (After the order is Confirmed)
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Please note that the above delivery timeline is an estimate and
              may vary depending on factors such as the availability of the
              products, the shipping address, and any unforeseen circumstances.
              We will do our best to deliver your order as soon as possible and
              will keep you informed of any changes to the delivery timeline.
              Thank you for your patience and understanding.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-5 mt-5 lg:flex-row">
            <div className="flex flex-col items-center justify-center gap-8 p-3 shadow-md bg-gray-50">
              <p className="text-sm font-semibold text-center">
                1. Order the Product and Specify the Delivery Method
              </p>
              <img src={icon1} alt="delivery method" className="w-28 h-28" />
            </div>
            <div className="flex flex-col items-center justify-center gap-8 p-3 shadow-md bg-gray-50">
              <p className="text-sm font-semibold text-center">
                2. You Will Receive an Order Confirmation Message
              </p>
              <img src={icon2} alt="delivery method" className="w-28 h-28" />
            </div>
            <div className="flex flex-col items-center justify-center gap-8 p-3 shadow-md bg-gray-50">
              <p className="text-sm font-semibold text-center">
                3. Wait for Your Order to Arrive
              </p>
              <img src={icon2} alt="delivery method" className="w-28 h-28" />
            </div>
            <div className="flex flex-col items-center justify-center gap-8 p-3 shadow-md bg-gray-50">
              <p className="text-sm font-semibold text-center">
                4. Pick up Your Order at The Checkout Area
              </p>
              <img src={icon4} alt="delivery method" className="w-28 h-28" />
            </div>
          </div>
        </div>

        <div className="p-5 bg-white rounded-md shadow-lg">
          <div>
            <h3 className="text-2xl font-medium">
              Exchange or Return of Goods
            </h3>
            <div className="mt-3">
              <p>
                {" "}
                If the product is of good quality, the buyer has the right to
                terminate the contract concluded at a distance within 14 days
                after its execution.
              </p>
              <p className="mt-3">
                In order for the right to terminate the agreement to be
                preserved, the consumer needs to monitor the preservation of the
                products in their original state. If the device is destroyed,
                damaged or damaged through no fault of the customer, the
                customer is not deprived of the opportunity to terminate the
                contract. If the value has decreased due to unpacking the
                product or checking its functionality, this does not mean that
                the consumer cannot write a request for a refund.
              </p>
            </div>
          </div>
          <div className="mt-5">
            <h3 className="text-2xl font-medium">
              The product is not accepted back if at least one of the components
              is missing:
            </h3>
            <ul className="mt-3 space-y-3 list-disc list-inside">
              <li> fully equipped equipment;</li>
              <li>
                a receipt proving the fact of purchase in the WoodMart online
                store;
              </li>
              <li>warranty card;</li>
              <li>
                an act with a description of the defect drawn up by the service
                department.
              </li>
            </ul>
          </div>
          <p className="mt-5">
            The money for the goods will be returned within the terms
            established by the current legislation.
          </p>
        </div>

        {/* faq accordion start*/}
        <div className="w-full p-5 space-y-5 bg-white rounded-md shadow-lg">
          <div>
            <h3 className="text-2xl font-medium">FAQs</h3>
            <hr />
            <div className="mt-5 space-y-5">
              <div>
                <div
                  onClick={() => setOpenDropdownIndex(1)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h6
                    className={`text-xs font-semibold uppercase lg:text-base hover:text-primary ${
                      openDropdownIndex === 1 && "text-primary"
                    }`}
                  >
                    Delivery charges for orders from the Online Shop?
                  </h6>
                  <MdKeyboardArrowDown
                    className={`${
                      openDropdownIndex === 1 ? "rotate-180" : ""
                    } transition-all duration-500 w-7 h-7 bg-gray-50 p-1 rounded-full`}
                  />
                </div>
                <div className="w-full overflow-hidden shadow-lg">
                  <div
                    className={`bg-gray-50 transition-all duration-500 ${
                      openDropdownIndex === 1 ? "h-44" : "h-0"
                    }`}
                  >
                    <p className="p-4 text-sm">
                      <b className="text-gray-600">Lorem Ipsum</b> is simply
                      dummy text of the printing and typesetting industry. Lorem
                      Ipsum has been the industry’s standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book. It has
                      survived not only five centuries, but also the leap into
                      electronic typesetting, remaining essentially unchanged.
                      It was popularised in the 1960s with the release of
                      Letraset sheets containing Lorem Ipsum passages, and more
                      recently with desktop publishing software like Aldus
                      PageMaker including versions of Lorem Ipsum. Tristique
                      parturient nulla ullamcorper at ullamcorper non orci
                      iaculis neque augue.
                    </p>
                  </div>
                </div>
              </div>
              <hr />
              <div className="relative">
                <div
                  onClick={() => setOpenDropdownIndex(2)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h6
                    className={`text-xs font-semibold uppercase lg:text-base hover:text-primary ${
                      openDropdownIndex === 2 && "text-primary"
                    }`}
                  >
                    How long will delivery take?
                  </h6>
                  <MdKeyboardArrowDown
                    className={`${
                      openDropdownIndex === 2 ? "rotate-180" : ""
                    } transition-all duration-500  w-7 h-7 bg-gray-50 p-1 rounded-full`}
                  />
                </div>
                <div className="w-full overflow-hidden shadow-lg">
                  <div
                    className={`bg-gray-50 transition-all duration-500  ${
                      openDropdownIndex === 2 ? "h-44" : "h-0"
                    }`}
                  >
                    <p className="p-4 text-sm">
                      <b className="text-gray-600">Lorem Ipsum</b> is simply
                      dummy text of the printing and typesetting industry. Lorem
                      Ipsum has been the industry’s standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book. It has
                      survived not only five centuries, but also the leap into
                      electronic typesetting, remaining essentially unchanged.
                      It was popularised in the 1960s with the release of
                      Letraset sheets containing Lorem Ipsum passages, and more
                      recently with desktop publishing software like Aldus
                      PageMaker including versions of Lorem Ipsum. Tristique
                      parturient nulla ullamcorper at ullamcorper non orci
                      iaculis neque augue.
                    </p>
                  </div>
                </div>
              </div>
              <hr />
              <div>
                <div
                  onClick={() => setOpenDropdownIndex(3)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h6
                    className={`text-xs font-semibold uppercase lg:text-base hover:text-primary ${
                      openDropdownIndex === 3 && "text-primary"
                    }`}
                  >
                    What exactly happens after ordering?
                  </h6>
                  <MdKeyboardArrowDown
                    className={`${
                      openDropdownIndex === 3 ? "rotate-180" : ""
                    } transition-all duration-500 w-7 h-7 bg-gray-50 p-1 rounded-full`}
                  />
                </div>
                <div className="w-full overflow-hidden shadow-lg">
                  <div
                    className={`bg-gray-50 transition-all duration-500 ${
                      openDropdownIndex === 3 ? "h-44" : "h-0"
                    }`}
                  >
                    <p className="p-4 text-sm">
                      <b className="text-gray-600">Lorem Ipsum</b> is simply
                      dummy text of the printing and typesetting industry. Lorem
                      Ipsum has been the industry’s standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book. It has
                      survived not only five centuries, but also the leap into
                      electronic typesetting, remaining essentially unchanged.
                      It was popularised in the 1960s with the release of
                      Letraset sheets containing Lorem Ipsum passages, and more
                      recently with desktop publishing software like Aldus
                      PageMaker including versions of Lorem Ipsum. Tristique
                      parturient nulla ullamcorper at ullamcorper non orci
                      iaculis neque augue.
                    </p>
                  </div>
                </div>
              </div>
              <hr />
              <div>
                <div
                  onClick={() => setOpenDropdownIndex(4)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h6
                    className={`text-xs font-semibold uppercase lg:text-base hover:text-primary ${
                      openDropdownIndex === 4 && "text-primary"
                    }`}
                  >
                    Do I receive an invoice for my order?
                  </h6>
                  <MdKeyboardArrowDown
                    className={`${
                      openDropdownIndex === 4 ? "rotate-180" : ""
                    } transition-all duration-500 w-7 h-7 bg-gray-50 p-1 rounded-full`}
                  />
                </div>
                <div className="w-full overflow-hidden shadow-lg">
                  <div
                    className={`bg-gray-50 transition-all duration-500  ${
                      openDropdownIndex === 4 ? "h-44" : "h-0"
                    }`}
                  >
                    <p className="p-4 text-sm">
                      <b className="text-gray-600">Lorem Ipsum</b> is simply
                      dummy text of the printing and typesetting industry. Lorem
                      Ipsum has been the industry’s standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book. It has
                      survived not only five centuries, but also the leap into
                      electronic typesetting, remaining essentially unchanged.
                      It was popularised in the 1960s with the release of
                      Letraset sheets containing Lorem Ipsum passages, and more
                      recently with desktop publishing software like Aldus
                      PageMaker including versions of Lorem Ipsum. Tristique
                      parturient nulla ullamcorper at ullamcorper non orci
                      iaculis neque augue.
                    </p>
                  </div>
                </div>
              </div>
              <hr />
              <div>
                <div
                  onClick={() => setOpenDropdownIndex(5)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <h6
                    className={`text-xs font-semibold uppercase lg:text-base hover:text-primary ${
                      openDropdownIndex === 5 && "text-primary"
                    }`}
                  >
                    Tellus ridicdiam eleifend id ullamcorper?
                  </h6>
                  <MdKeyboardArrowDown
                    className={`${
                      openDropdownIndex === 5 ? "rotate-180" : ""
                    } transition-all duration-500 w-7 h-7 bg-gray-50 p-1 rounded-full`}
                  />
                </div>
                <div className="w-full overflow-hidden shadow-lg">
                  <div
                    className={`bg-gray-50 transition-all duration-500 ${
                      openDropdownIndex === 5 ? "h-44" : "h-0"
                    }`}
                  >
                    <p className="p-4 text-sm">
                      <b className="text-gray-600">Lorem Ipsum</b> is simply
                      dummy text of the printing and typesetting industry. Lorem
                      Ipsum has been the industry’s standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book. It has
                      survived not only five centuries, but also the leap into
                      electronic typesetting, remaining essentially unchanged.
                      It was popularised in the 1960s with the release of
                      Letraset sheets containing Lorem Ipsum passages, and more
                      recently with desktop publishing software like Aldus
                      PageMaker including versions of Lorem Ipsum. Tristique
                      parturient nulla ullamcorper at ullamcorper non orci
                      iaculis neque augue.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* faq accordion end */}
      </div>

      <div className="hidden p-5 bg-white rounded-md shadow-lg lg:block h-[18rem]">
        <h3 className="text-lg font-medium">Need a help ?</h3>
        <div>
          <div className="flex items-center gap-2 mt-3 cursor-pointer">
            <div className="p-2 bg-primary rounded-full">
              <FaPhoneAlt className="w-5 h-5 text-white " />
            </div>
            <a href="tel:+880XXXXXXXXXX" className="text-sm font-medium">
              +880XXXXXXXXXX
            </a>
          </div>
          <div className="flex items-center gap-2 mt-3 cursor-pointer">
            <div className="p-2 bg-primary rounded-full">
              <FaRegEnvelope className="w-5 h-5 text-white " />
            </div>
            <a
              href="mailto:business@gmail.com"
              className="text-sm font-medium cursor-pointer"
            >
              <span className="font-semibold">Email: </span>business@gmail.com
            </a>
          </div>
        </div>
        <div className="mt-5 space-y-5">
          {" "}
          <h3 className="text-xl font-semibold text-primary">Subscribe us</h3>
          <div className="flex items-center gap-3">
            <a
              href="https://m.facebook.com/digital.weero/videos/"
              target="_blank"
              rel="noreferrer"
              className="p-3 duration-300 bg-primary rounded-full cursor-pointer hover:bg-primary"
            >
              <FaSquareFacebook className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://weerodigital.com/"
              target="_blank"
              rel="noreferrer"
              className="p-3 duration-300 bg-primary rounded-full cursor-pointer hover:bg-primary"
            >
              <FaWhatsapp className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://twitter.com/weerodigital"
              target="_blank"
              rel="noreferrer"
              className="p-3 duration-300 bg-primary rounded-full cursor-pointer hover:bg-primary"
            >
              <FaTwitter className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.youtube.com/channel/UC_fRc22P9pqK2c1HMMS9faA"
              target="_blank"
              rel="noreferrer"
              className="p-3 duration-300 bg-primary rounded-full cursor-pointer hover:bg-primary"
            >
              <FaYoutube className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.instagram.com/weerodigital/"
              target="_blank"
              rel="noreferrer"
              className="p-3 duration-300 rounded-full cursor-pointer bg-primary hover:bg-primary"
            >
              <FaInstagram className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPolicy;
