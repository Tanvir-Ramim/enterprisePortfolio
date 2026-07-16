import { Link, useLocation, useParams } from "react-router-dom";

// import Confetti from "react-confetti";
import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

import "./ThankYou.css";
import Api from "../../Axios/api";

const ThankYou = () => {
  const [confetti, setConfetti] = useState(false);
  const [invoiceData, setInvoiceData] = useState({});

  // const confettiConfig = {
  //   particleCount: 100,
  //   spread: 70,
  //   origin: { y: 0.6 },
  // };
  useEffect(() => {
    setConfetti(true);

    // Trigger confetti when the component is mounted
    return () => {
      // Reset confetti after a delay
      setTimeout(() => {
        setConfetti(false);
      }, 6000);
    };
  }, []);

  // const [loader, setLoader] = useState(false);

  const downloadPDF = () => {
    const capture = document.querySelector(".actual-invoice");
    // setLoader(true);
    html2canvas(capture).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const doc = new jsPDF("p", "mm", "a4");
      const componentWidth = doc.internal.pageSize.getWidth();
      const componentHeight = doc.internal.pageSize.getHeight();
      const scale = Math.min(
        componentWidth / canvas.width,
        componentHeight / canvas.height
      );
      const scaledWidth = canvas.width * scale;
      const scaledHeight = canvas.height * scale;
      const xOffset = (componentWidth - scaledWidth) / 2;
      const yOffset = (componentHeight - scaledHeight) / 2;
      doc.addImage(imgData, "PNG", xOffset, yOffset, scaledWidth, scaledHeight);
      doc.save("Invoice.pdf");
    });
  };

  // const draw = {
  //   hidden: { pathLength: 0, opacity: 0 },
  //   visible: (i) => {
  //     const delay = 1 + i * 0.5;
  //     return {
  //       pathLength: 1,
  //       opacity: 1,
  //       transition: {
  //         pathLength: { delay, type: "spring", duration: 1.5, bounce: 0 },
  //         opacity: { delay, duration: 0.01 },
  //       },
  //     };
  //   },
  // };
  const { id, email } = useParams();
  // get invoice
  console.log(id);
  const invoice = async () => {
    try {
      const res = await Api.get(`/order/${id}/${email}`);
      console.log(res);

      if (res.status === 200) {
        const originalData = res.data.data[0];

        return setInvoiceData(originalData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    invoice();
  }, [id]);
  console.log(invoiceData);

  const printableDivRef = useRef(null);

  const handlePrint = () => {
    const printContents = printableDivRef.current.innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents; // Trigger the browser's print dialog
  };

  return (
    <>
      <div className="flexCenter z-[999999]">
        <div className="mt-20 bg-gray-100">
          <div className="pt-6 bg-white md:mx-auto">
            <svg
              viewBox="0 0 24 24"
              className="w-16 h-16 mx-auto my-6 text-green-600"
            >
              <path
                fill="currentColor"
                d="M12,0A12,12,0,1,0,24,12,12.014,12.014,0,0,0,12,0Zm6.927,8.2-6.845,9.289a1.011,1.011,0,0,1-1.43.188L5.764,13.769a1,1,0,1,1,1.25-1.562l4.076,3.261,6.227-8.451A1,1,0,1,1,18.927,8.2Z"
              ></path>
            </svg>
            <div className="text-center">
              <h3 className="text-base font-semibold text-center text-gray-900 md:text-2xl">
                Order Placement Done!
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:max-w-[85rem] px-4 sm:px-6 lg:px-8 mx-auto my-4 sm:my-10">
        <h3 className="font-bold text-center uppercase">Invoice</h3>
        <div className="mx-auto sm:w-11/12 lg:w-3/4 ">
          {/* <!-- Card --> */}
          <div
            ref={printableDivRef}
            className="flex flex-col p-4 bg-white shadow-md actual-invoice sm:p-10 rounded-xl dark:bg-gray-800"
          >
            {/* <!-- Grid --> */}
            <div className="flex justify-between items-start flex-col lg:flex-row gap-2">
              <div>
                {/* <img src={""} className="w-40 mx-auto " /> */}

                <h1 className="mt-2 text-xs font-extrabold text-center md:text-xl text-primary dark:text-white">
                  Wee Enterprise
                </h1>
              </div>
              {/* <!-- Col --> */}

              <div className="lg:text-end">
                <h2 className="text-2xl font-semibold text-gray-800 md:text-3xl dark:text-gray-200">
                  Invoice #
                </h2>
                <span className="block mt-1 text-gray-500">
                  {invoiceData?._id}
                </span>

                <address className="mt-4 not-italic text-gray-800 dark:text-gray-200">
                  45 Mirpur..
                  <br />
                  Latheronwheel
                  <br />
                  KW5 8NW, London
                  <br />
                  United Kingdom
                  <br />
                </address>
              </div>
              {/* <!-- Col --> */}
            </div>
            {/* <!-- End Grid --> */}

            {/* <!-- Grid --> */}
            <div className="grid gap-3 mt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Bill to:
                </h3>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  {invoiceData?.name}
                </h3>
                <address className="mt-2 not-italic text-gray-500">
                  {invoiceData?.address}
                  <br />
                  {invoiceData?.area}
                  <br />
                  {invoiceData?.city}
                  <br />
                  {invoiceData?.email}
                  <br />
                  {invoiceData?.phone}
                </address>
              </div>
              {/* <!-- Col --> */}

              <div className="space-y-2 sm:text-end">
                {/* <!-- Grid --> */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2">
                  <dl className="grid sm:grid-cols-5 gap-x-3">
                    <dt className="col-span-3 font-semibold text-gray-800 dark:text-gray-200">
                      Invoice date:
                    </dt>
                    <dd className="col-span-2 text-gray-500">
                      {new Date(invoiceData?.createdAt)?.toLocaleDateString(
                        "en-US"
                      )}
                    </dd>
                  </dl>
                </div>
                {/* <!-- End Grid --> */}
              </div>
              {/* <!-- Col --> */}
            </div>
            {/* <!-- End Grid --> */}

            {/* <!-- Table --> */}
            <div className="w-[100%] overflow-auto">
              <table className="mt-6 w-full">
                <thead>
                  <tr className="text-xs font-medium text-gray-500 uppercase border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2 px-4 text-left">Item</th>
                    <th className="py-2 px-4 text-left">SKU</th>
                    <th className="py-2 px-4 text-left">Qty</th>
                    <th className="py-2 px-4 text-left">Rate</th>
                    <th className="py-2 px-4 text-left">Offer</th>
                    <th className="py-2 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {invoiceData?.products?.map((product, i) => (
                    <tr key={i} className="py-4">
                      <td className="py-2 flex items-center gap-x-2 px-4 font-medium text-gray-200">
                        <img
                          src={product?.image}
                          className="w-8 h-8 rounded-lg "
                          alt="oops! "
                        />{" "}
                        {product?.name}
                      </td>
                      <td className="py-2 px-4 text-gray-200">
                        {product?.SKU}
                      </td>
                      <td className="py-2 px-4 text-gray-200">
                        {Number(product?.quantity)}
                      </td>
                      <td className="py-2 px-4 text-gray-200">
                        {Number(product?.price) + Number(product?.discount)}
                      </td>
                      <td className="py-2 px-4 text-right text-gray-200">
                        {Number(product?.discount) * Number(product?.quantity)}
                      </td>
                      <td className="py-2 px-4 text-right text-gray-200">
                        {Number(product?.price) * Number(product?.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* <!-- End Table --> */}

            {/* <!-- Flex --> */}
            <div className="flex mt-8 sm:justify-end">
              <div className="w-full max-w-2xl space-y-2 sm:text-end">
                {/* <!-- Grid --> */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2">
                  <dl className="grid sm:grid-cols-5 gap-x-3">
                    <dt className="col-span-3 font-semibold text-gray-800 dark:text-gray-200">
                      Subtotal:
                    </dt>
                    <dd className="col-span-2 text-gray-500">
                      {invoiceData?.price}
                    </dd>
                  </dl>
                  <dl className="grid sm:grid-cols-5 gap-x-3">
                    <dt className="col-span-1 font-semibold text-gray-800 dark:text-gray-200">
                      Shipping:
                    </dt>

                    <dd className=" text-gray-500">
                      PerKg-{invoiceData?.priceInfo?.perKg}
                    </dd>
                    <dd className=" text-gray-500">
                      Weight-{invoiceData?.priceInfo?.totalweight}
                    </dd>
                    <dd className=" text-gray-500">
                      Cost-{invoiceData?.priceInfo?.shippingCost}
                    </dd>
                  </dl>

                  <dl className="grid sm:grid-cols-5 gap-x-3">
                    <dt className="col-span-3 font-semibold text-gray-800 dark:text-gray-200">
                      Total:
                    </dt>
                    <dd className="col-span-2 text-gray-500">
                      {invoiceData?.price + invoiceData?.deliveryFee}
                    </dd>
                  </dl>
                </div>
                {/* <!-- End Grid --> */}
              </div>
            </div>
            {/* <!-- End Flex --> */}

            <div className="mt-8 sm:mt-12">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Thank you!
              </h4>
              <p className="text-gray-500">
                If you have any questions concerning this invoice, use the
                following contact information:
              </p>
              <div className="mt-2">
                <p className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                  admin@gmail.com
                </p>
                <p className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                  +01000000000
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-500">© 2024 Wee Enterprise.</p>
            <Link
              to="https://weerodigital.com/"
              target="_blank"
              title="Developer Mahmudul Hasan"
              className="mt-4 text-blue-400 text-end text-xs font-semibold"
            >
              Copyright © WeeroDigital. All Right Reserved.
            </Link>
          </div>
          {/* <!-- End Card --> */}

          {/* <!-- Buttons --> */}
          <div className="flex justify-end mt-6 gap-x-3">
            <span
              onClick={downloadPDF}
              className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 align-middle transition-all bg-white border rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-600 dark:bg-gray-800 dark:hover:bg-slate-800 dark:border-gray-700 dark:text-gray-400 dark:hover:text-white dark:focus:ring-offset-gray-800"
            >
              <svg
                className="flex-shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              DOWNLOAD
            </span>
            <span
              className="inline-flex items-center px-3 py-2 text-sm font-semibold border border-transparent rounded-lg cursor-pointer text-gray-200 bg-primary gap-x-2 disabled:opacity-50 disabled:pointer-events-none dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
              onClick={handlePrint}
            >
              <svg
                className="flex-shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect width="12" height="8" x="6" y="14" />
              </svg>
              Print
            </span>
          </div>
          {/* <!-- End Buttons --> */}
        </div>
      </div>
      <div className="container mx-auto text-center">
        <p> Have a great day! </p>
        <div className="py-10 text-center">
          <Link
            to="/"
            className="px-12 py-3 font-semibold text-gray-200 bg-primary "
          >
            Continue Shopping
          </Link>
        </div>
      </div>
      {/* <!-- End Invoice --> */}
    </>
  );
};

export default ThankYou;
