import { useForm } from "react-hook-form";
import { useState } from "react";
import toast from "react-hot-toast";
import Api from "../../Axios/api";

const RequestQuote = () => {
  const [showName, setShowName] = useState({});

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleFormData = async (data) => {
    console.log(data);
    try {
      const quota = {
        name: data.name,
        company: data.company,
        phone: data.phone,
        email: data.email,
        address: data.address,
        pdfLink: showName,
        note: data.note,
      };

      const formData = new FormData();
      for (const key in quota) {
        formData.append(key, quota[key]);
      }

      const res = await Api.post(`/order/quotation`, formData);
      if (res.status === 201) {
        toast.success("Banner added successfully");

        setShowName(undefined);
      }
      reset();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="container mx-auto mt-8">
      {/* contact form */}
      <div className="flex flex-wrap justify-center gap-5 mx-3 lg:mx-auto">
        <div className="p-5 mt-5 bg-white rounded-md shadow-lg lg:w-full">
          <h3 className="text-lg font-medium">Request For Quotation</h3>
          <form
            onSubmit={handleSubmit(handleFormData)}
            className="mt-5 space-y-5"
          >
            {/* INPUT PDF FILE */}
            <div className="w-full">
              <label
                className="flex h-full w-max items-end gap-4 rounded-md bg-[#f9f9f9] px-4 py-2  border-[1px] border-gray-300 cursor-pointer"
                htmlFor="file"
              >
                <p className="text-black">
                  {showName?.name ? showName?.name : "Choose PDF File"}
                </p>
              </label>
              <input
                type="file"
                className="hidden"
                id="file"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const imageFile = e.target.files[0];
                    setShowName(imageFile);
                  }
                }}
                accept=".pdf"
                placeholder="file"
              />
              {errors.file && (
                <span className="mt-1 text-sm font-semibold text-red-600">
                  This field is required
                </span>
              )}
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-5">
              {/* NAME INPUT */}
              <div className="w-full">
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                  placeholder="Name"
                />
                {errors.name && (
                  <span className="mt-1 text-sm font-semibold text-red-600">
                    This field is required
                  </span>
                )}
              </div>
              {/*COMPANY NAME INPUT */}
              <div className="w-full">
                <input
                  type="text"
                  {...register("company", { required: true })}
                  className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                  placeholder="Company name"
                />
                {errors.company && (
                  <span className="mt-1 text-sm font-semibold text-red-600">
                    This field is required
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-5">
              {/* PHONE INPUT */}
              <div className="w-full">
                <input
                  type="text"
                  {...register("phone", { required: true })}
                  className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                  placeholder="phone"
                />
                {errors.phone && (
                  <span className="mt-1 text-sm font-semibold text-red-600">
                    This field is required
                  </span>
                )}
              </div>
              {/*Email INPUT */}
              <div className="w-full">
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
            </div>
            {/*Address INPUT */}
            <div className="w-full">
              <input
                type="text"
                {...register("address", { required: true })}
                className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                placeholder="address"
              />
              {errors.address && (
                <span className="mt-1 text-sm font-semibold text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <div>
              <textarea
                {...register("note", { required: true })}
                cols="30"
                rows="5"
                className="w-full px-3 py-2 text-gray-400 border-[1px] outline-none placeholder:text-gray-400 caret-gray-600"
                placeholder="Your note"
              ></textarea>
              {errors.note && (
                <span className="mt-1 text-sm font-semibold text-red-600">
                  This field is required
                </span>
              )}
            </div>
            <button className="px-5 py-2 font-medium text-white bg-primary hover:bg-[#e9761e] rounded-md duration-300 cursor-pointer">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RequestQuote;
