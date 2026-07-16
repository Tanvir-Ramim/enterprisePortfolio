import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useSpring, animated } from "react-spring";
import Api from "../../Axios/api";

function PaymentSuccess() {
  const fadeIn = useSpring({
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 1000 },
  });

  const slideIn = useSpring({
    from: { transform: "translateX(-100%)" },
    to: { transform: "translateX(0%)" },
    config: { duration: 800 },
  });
  //############### data fetch start//#################

  const tran_id = useParams();
  const muo = useLocation();
  console.log(muo);
  const [inv, setInv] = useState({});
  const myVoice = async () => {
    try {
      const res = await Api.get(`/ssl-payment/${tran_id["*"]}`);
      console.log(res);
      if (res.status === 200) {
        setInv(res.data.data);
      }
    } catch (err) {
      console.error(err.code);
    }
  };

  //####################//######################

  useEffect(() => {
    myVoice();
  }, [tran_id["*"]]);

  console.log("Invoice", inv);
  //############### data fetch end //#################
  return (
    <div className="bg-gray-100 min-h-screen ">
      <body className="bg-gray-200 print:bg-white md:flex lg:flex xl:flex print:flex md:justify-center lg:justify-center xl:justify-center print:justify-center sf">
        <div className="lg:w-1/12 xl:w-1/4"></div>
        <div className="w-full bg-white lg:w-full xl:w-2/3 lg:mt-20 lg:mb-20 lg:shadow-xl xl:mt-02 xl:mb-20 xl:shadow-xl print:transform print:scale-90">
          <header className="flex flex-col items-center px-8 pt-20 text-lg text-center bg-white border-t-8 border-green-700 md:block lg:block xl:block print:block md:items-start lg:items-start xl:items-start print:items-start md:text-left lg:text-left xl:text-left print:text-left print:pt-8 print:px-2 md:relative lg:relative xl:relative print:relative">
            <div className="flex flex-row mt-12 mb-2 ml-0 text-base font-bold md:text-xl lg:text-2xl xl:text-3xl print:text-2xl lg:ml-12 xl:ml-12">
              INVOICE
              <div className="text-green-700">
                <span className="mr-4 text-sm">■ </span> #
              </div>
              <span id="invoice_id" className="text-gray-500">
                {inv?._id?.slice(0, 6)}
              </span>
            </div>
            <div className="flex flex-col lg:ml-12 xl:ml-12 print:text-sm">
              <span>Paid date: {inv?.createdAt?.split("T")[0]}</span>
            </div>
            <div className="px-8 py-2 mt-16 text-3xl font-bold text-green-700 border-4 border-green-700 border-dotted md:absolute md:right-0 md:top-0 md:mr-12 lg:absolute lg:right-0 lg:top-0 xl:absolute xl:right-0 xl:top-0 print:absolute print:right-0 print:top-0 lg:mr-20 xl:mr-20 print:mr-2 print:mt-8">
              {inv?.paymentStatus}
            </div>
            <contract className="flex flex-col m-12 text-center lg:m-12 md:flex-none md:text-left md:relative md:m-0 md:mt-16 lg:flex-none lg:text-left lg:relative xl:flex-none xl:text-left xl:relative print:flex-none print:text-left print:relative print:m-0 print:mt-6 print:text-sm">
              <span className="font-extrabold md:hidden lg:hidden xl:hidden print:hidden">
                FROM
              </span>

              <from>
                <span id="company-name" className="font-medium">
                  Wee Enterprise
                </span>
                <div className="flex flex-col text-sm">
                  <span id="company-country">
                    <span className="flag-icon flag-icon-us"></span> Level 11 &
                    12, Medona Tower,
                  </span>
                  <div className="flex-row">
                    <span id="c-city"> 28, Mohakhali C/A,</span>,
                  </div>
                  <span id="company-address"> Dhaka-1212</span>
                  <span id="company-phone">+8801972525821</span>
                  <span id="company-mail">weero@gmail.com</span>
                </div>
              </from>
              <span className="mt-12 font-extrabold md:hidden lg:hidden xl:hidden print:hidden">
                TO
              </span>
              <to className="flex flex-col md:absolute md:right-0 md:text-right lg:absolute lg:right-0 lg:text-right print:absolute print:right-0 print:text-right">
                <span id="person-country">
                  <span className="font-bold"> {inv?.name}</span>
                </span>
                <div className="flex-row text-sm">
                  <span id="p-postal">{inv?.email}</span>
                </div>
                <span id="person-address" className="text-sm">
                  {inv?.phone}
                </span>
                <span id="person-phone" className="text-sm">
                  {inv?.address}
                </span>
                <span id="person-phone" className="text-sm">
                  {inv?.area} ,{inv?.city}
                </span>
              </to>
            </contract>
          </header>
          <hr className="border-gray-300 md:mt-8 print:hidden" />
          <content>
            <div
              id="content"
              className="flex justify-center md:p-8 lg:p-20 xl:p-20 print:p-2"
            >
              <table
                className="w-full text-left table-auto print:text-sm"
                id="table-items"
              >
                <thead>
                  <tr className="text-white bg-gray-700 print:bg-gray-300 print:text-black">
                    <th className="px-4 py-2">Product</th>
                    <th className="px-4 py-2 text-right">Quantity</th>
                    <th className="px-4 py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {inv?.products?.slice()?.map((invo, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2 border">{invo?.name}</td>

                      <td className="px-4 py-2 text-right border tabular-nums slashed-zero">
                        {invo?.quantity}
                      </td>
                      <td className="px-4 py-2 text-right border tabular-nums slashed-zero">
                        {invo?.price} Tk.
                      </td>
                    </tr>
                  ))}

                  <tr className="text-white bg-gray-700 print:bg-gray-300 print:text-black">
                    <td className="invisible"></td>

                    <td className="px-4 py-2 font-extrabold text-right border">
                      Offer Price
                    </td>
                    <td className="px-4 py-2 text-right border tabular-nums slashed-zero">
                      {inv?.priceInfo?.offerPrice} Tk.
                    </td>
                  </tr>
                  <tr className="text-white bg-gray-700 print:bg-gray-300 print:text-black">
                    <td className="invisible"></td>

                    <td className="px-4 py-2 font-extrabold text-right border">
                      Shipping sost
                    </td>
                    <td className="px-4 py-2 text-right border tabular-nums slashed-zero">
                      {inv?.priceInfo?.shippingCost} Tk.
                    </td>
                  </tr>
                  <tr className="text-white bg-gray-700 print:bg-gray-300 print:text-black">
                    <td className="invisible"></td>

                    <td className="px-4 py-2 font-extrabold text-right border">
                      Total
                    </td>
                    <td className="px-4 py-2 text-right border tabular-nums slashed-zero">
                      {inv?.priceInfo?.totalCost} Tk.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </content>
          <payment-history>
            <div className=" print:mb-2 print:mt-2">
              <h2 className="text-xl font-semibold text-center print:text-sm">
                Payment History
              </h2>
              <div className="flex flex-col items-center text-center print:text-sm">
                <p className="font-medium">
                  {" "}
                  {inv?.createdAt?.split("T")[0]}
                  <span className="font-light">
                    <i className="lab la-cc-mastercard la-lg">
                      {" "}
                      Online Banking <span className="ml-1">
                        {inv?._id}
                      </span>{" "}
                    </i>
                  </span>
                </p>
              </div>
            </div>
          </payment-history>
          <div className="flex mt-5 flex-col items-center mb-24 leading-relaxed print:mt-0 print:mb-0">
            <span className="w-64 text-xl text-center text-black border-b-2 border-black border-dotted opacity-75 sign print:text-xl">
              {inv?.code?.name}
            </span>
            <span className="text-center">Buyer</span>
          </div>
          <footer className="flex flex-col items-center justify-center pb-20 leading-loose text-white bg-gray-700 print:bg-white print:pb-0">
            <span className="mt-4 text-xs print:mt-0">
              Invoice generated on {inv?.createdAt?.split("T")[0]}
            </span>
            <span className="mt-4 text-base print:text-xs">
              © 2024 Wee Enterprise. All rights reserved.
            </span>
            <span className="print:text-xs">Mouchak, Dhaka-1217</span>
            <a
              href="https://weepoka.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="print:hidden text-xs text-blue-500">
                Developed by Wee Enterprise
              </span>
            </a>
          </footer>
        </div>
        <div className="lg:w-1/12 xl:w-1/4"></div>
      </body>
    </div>
  );
}

export default PaymentSuccess;
