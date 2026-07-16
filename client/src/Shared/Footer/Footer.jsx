import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTwitter, FaYoutube, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Address from "./components/social/Address/Address";
import Email from "./components/social/Address/Email";
import Number from "./components/social/Address/Number";

const Footer = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
    };
    scrollToTop();
  }, [pathname]);
  return (
    <div className="mt-5 bg-white px-4">
      <div className="container py-10 mx-auto space-y-5">
        <div className="grid md:grid-cols-4 grid-cols-1  flex-wrap justify-between gap-5 mx-3 ">
          <div className="flex items-start justify-between md:justify-normal gap-3">
            <p className="md:text-base text-sm font-semibold sm:text-lg text-btnPrimary">
              FASTEST DELIVERY <br /> POSSIBLE
            </p>
            <div className="p-2 bg-primary rounded-full  sm:ml-0 ml-2">
              <MdOutlineKeyboardArrowRight className="md:size-6 size-4  text-white" />
            </div>
          </div>
          <div className="flex items-start justify-between md:justify-normal gap-3">
            <p className="md:text-base text-sm font-semibold sm:text-lg text-btnPrimary">
              SECURE PAYMENT <br /> SYSTEM
            </p>
            <div className="p-2 bg-primary rounded-full  sm:ml-0 ml-[10px]">
              <MdOutlineKeyboardArrowRight className="md:size-6  text-white" />
            </div>
          </div>
          <div className="flex  items-start justify-between md:justify-normal gap-3">
            <p className="md:text-base text-sm font-semibold sm:text-lg text-btnPrimary">
              CASH ON DELIVERY <br /> AT YOUR DOORS
            </p>
            <div className="p-2 bg-primary rounded-full ">
              <MdOutlineKeyboardArrowRight className="md:size-6  text-white" />
            </div>
          </div>
          <div className="flex items-start justify-between md:justify-normal gap-3">
            <p className="md:text-base text-sm font-semibold sm:text-lg text-btnPrimary">
              AUTHENTICITY <br /> 100% GUARANTEED
            </p>
            <div className="p-2 bg-primary rounded-full ">
              <MdOutlineKeyboardArrowRight className="md:size-6  text-white" />
            </div>
          </div>
        </div>
        <hr />

        <div className="grid md:grid-cols-4 grid-cols-1  flex-wrap items-start justify-between gap-8 mx-3">
          <div className="space-y-5">
            {/* logo */}
            <h1 className="hidden text-3xl lg:block text-btnPrimary">
              Wee Enterprise
            </h1>
            <div>
              <h6 className="text-sm font-bold text-primary">
                Registered Office:
              </h6>
              {/* <p className="text-xs">
                Flat-A1, Holy Garden, House-2/1, Road-2, <br /> Mirpur-2, Dhaka
              </p> */}
              <Address title="7901 4th St N Ste 300, St. Petersburg, Fl 33702 Pinellas, Florida" />
            </div>
            <div>
              <h6 className="text-sm font-bold text-primary">Email Us:</h6>

              <Email title="example@gmail.com" />

              <Email title="letstalk@example.com" />
            </div>
            <div>
              {" "}
              <p className="text-xs">
                <span className="text-sm font-bold text-primary">Hotline:</span>
                <Number title=" +(123) 1234-567-8901 (10am to 7pm)" />
              </p>
            </div>
            <div>
              <h6 className="text-sm font-bold text-primary">
                B2B Sales & WhatsApp Number:
              </h6>

              <Number title="  +(123) 1234-567-8901" />
              <Number title="  +(123) 1234-567-8901" />
            </div>
          </div>
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-btnPrimary">
              Useful Links
            </h3>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="hover:text-primary text-lightash">
                About us
              </Link>
              <Link to="/contact" className="hover:text-primary  text-lightash">
                Our contacts
              </Link>
              <Link
                to="/terms-and-condition"
                className="hover:text-primary text-lightash"
              >
                Terms and conditions
              </Link>
              <Link to="/privacy" className="hover:text-primary text-lightash">
                Privacy policy
              </Link>
              <Link
                to="/delivery-policy"
                className="hover:text-primary text-lightash"
              >
                Delivery and return policy
              </Link>
              <Link to="/blog" className="hover:text-primary text-lightash">
                Blog
              </Link>
            </div>
          </div>
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-btnPrimary">
              Account info
            </h3>
            <div className="flex flex-col gap-3">
              {/* <Link to="/my-account" className="hover:text-primary">
                My account
              </Link> */}
              <Link to="/customer" className="hover:text-primary text-lightash">
                Orders
              </Link>
              <Link to="/wishlist" className="hover:text-primary text-lightash">
                My wishlist
              </Link>
              <Link
                to="/track-order"
                className="hover:text-primary text-lightash"
              >
                Track order
              </Link>
            </div>
          </div>
          <div className="space-y-5">
            {" "}
            <h3 className="text-xl font-semibold text-btnPrimary">
              Subscribe us
            </h3>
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
        <hr />
        <p className="text-[12px] font-normal text-center text-primary ">
          Copyright © {new Date().getFullYear()} Wee Enterprise. All Right
          Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
