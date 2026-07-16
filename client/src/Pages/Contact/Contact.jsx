import {
  FaInstagram,
  FaSquareFacebook,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { FaPhoneAlt, FaRegEnvelope } from "react-icons/fa";
import { useForm } from "react-hook-form";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import { Link, useLocation } from "react-router-dom";
import Api from "../../Axios/api";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { pathname } = useLocation();
  useTitle("Contact");

  const handleFormData = async (data) => {
    try {
      const res = await Api.post(`query/customer`, data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="container mx-auto mt-8">
      <div className="mx-3">
        <Breadcrumbs prevPath="" path={pathname} />
      </div>
      <div className="mt-5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4377.690410777963!2d-82.6407105238556!3d27.844335819434903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2e6a2b7eab4db%3A0x251ced89c2d75cc7!2s7901%204th%20St%20N%20STE%3A%20300%2C%20St.%20Petersburg%2C%20FL%2033702%2C%20USA!5e1!3m2!1sen!2sbd!4v1739679696607!5m2!1sen!2sbd"
          height="450"
          style={{ border: "0" }}
          allowfullscreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full rounded-md"
        ></iframe>
      </div>

      {/* contact form */}
      <div className="flex flex-col justify-center gap-5 mx-3 mt-5 md:mt-10 lg:flex-row lg:mx-auto">
        <div className="p-5 bg-white rounded-md shadow-lg lg:w-[73rem] w-full">
          <h3 className="text-lg font-medium text-center text-primary  md:text-2xl">
            Get in touch
          </h3>
          <form
            onSubmit={handleSubmit(handleFormData)}
            className="mt-5 space-y-5"
          >
            <div className="flex items-center gap-5">
              <div className="w-full">
                <input
                  type="text"
                  {...register("first", { required: true })}
                  className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                  placeholder="First name"
                />
                {errors.first && (
                  <span className="mt-1 text-sm font-semibold text-red-600">
                    This field is required
                  </span>
                )}
              </div>
              <div className="w-full">
                <input
                  type="text"
                  {...register("last", { required: true })}
                  className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                  placeholder="Last name"
                />
                {errors.last && (
                  <span className="mt-1 text-sm font-semibold text-red-600">
                    This field is required
                  </span>
                )}
              </div>
            </div>
            <div>
              <input
                type="email"
                {...register("email", { required: true })}
                className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                placeholder="Email"
              />
              {errors.email && (
                <span className="mt-1 text-sm font-semibold text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div>
              <textarea
                {...register("details", { required: true })}
                cols="30"
                rows="5"
                className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                placeholder="Your Message"
              ></textarea>
              {errors.details && (
                <span className="mt-1 text-sm font-semibold text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div className="flex justify-center">
              <button className="px-5 py-2 font-medium text-white bg-primary hover:bg-[#e9761e] rounded-md duration-300 cursor-pointer">
                Send Message
              </button>
            </div>
          </form>
        </div>
        <div className="p-5 bg-white rounded-md shadow-lg ">
          <h3 className="text-lg md:text-xl font-medium text-primary">
            Need a help ?
          </h3>
          <div>
            <div className="flex items-center gap-2 mt-3 cursor-pointer">
              <div className="p-2 bg-primary rounded-full">
                <FaPhoneAlt className="w-5 h-5 text-white " />
              </div>
              <a
                href="tel:+(123) 1234-567-8901"
                className="text-sm font-medium"
              >
                +(123) 1234-567-8901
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

      <div className="flex flex-col gap-5 mx-3 md:my-10 my-5 lg:flex-row justify-center">
        <div className="px-4 py-8  bg-white rounded-md shadow-lg w-full lg:w-[20rem]">
          <div className="space-y-1">
            <h6 className="text-lg font-semibold">Registered Office:</h6>
            <p className="text-sm py-2">
              7901 4th St N Ste 300, St. Petersburg, Fl 33702 Pinellas, Florida
            </p>
          </div>
          <p className="text-sm my-0">
            <span className="text-base font-medium">Phone : </span>+(123)
            1234-567-8901
          </p>
          <p className="text-sm">
            <span className="text-base font-medium">Email : </span>
            business@gmail.com
          </p>
        </div>
        <div className="px-4 py-8  bg-white rounded-md shadow-lg w-full lg:w-[20rem]">
          <div className="space-y-1">
            <h6 className="text-lg font-semibold">Registered Office: </h6>
            <p className="text-sm py-2">
              7901 4th St N Ste 300, St. Petersburg, Fl 33702 Pinellas, Florida
            </p>
          </div>
          <p className="text-sm">
            <span className="text-base font-medium">Phone : </span>+(123)
            1234-567-8901
          </p>
          <p className="text-sm">
            <span className="text-base font-medium">Email : </span>
            business@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
