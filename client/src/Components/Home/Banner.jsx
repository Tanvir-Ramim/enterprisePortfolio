import { useContext, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";
import { BanProvider } from "../../context/BannerProvider";
import Countdown from "./Countdown";

const Banner = () => {
  const { banners, offer, ad1, ad2 } = useContext(BanProvider);

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === 1 ? 0 : prevIndex + 1));
  };

  // effect

  // log
  // console.log(offer);
  return (
    <div className="container px-4 mx-auto mt-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* CAROUSEL */}
        <div className="relative w-full">
          {/* Carousel wrapper */}
          <div className="w-full h-full overflow-hidden rounded-lg ">
            {/* Carousel items */}
            {banners?.map((image, index) => (
              <div
                key={index}
                className={`h-[220px] md:h-[500px] ${
                  activeIndex === index ? "block h-full w-full" : "hidden"
                } duration-700 ease-in-out`}
              >
                <img
                  src={image?.bannerImage[0]?.url}
                  className="block object-fit w-full h-full"
                  alt="..."
                />
              </div>
            ))}
          </div>

          {/* Slider indicators */}
          <div className="absolute flex p-2 space-x-3 -translate-x-1/2 bg-white rounded-full bottom-5 left-1/2 rtl:space-x-reverse">
            {banners?.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`w-3 h-3 rounded-full ${
                  activeIndex === index ? "bg-black" : "bg-gray-300"
                }`}
                onClick={() => setActiveIndex(index)}
              ></button>
            ))}
          </div>
          {/* Slider controls */}
          <button
            type="button"
            className="absolute top-0 flex items-center justify-center h-full px-4 cursor-pointer start-0 group focus:outline-none"
            data-carousel-prev
            onClick={handlePrev}
          >
            {/* Prev button icon */}
            <IoIosArrowBack className="w-8 h-8" />
          </button>
          <button
            type="button"
            className="absolute top-0 flex items-center justify-center h-full px-4 cursor-pointer end-0 group focus:outline-none"
            data-carousel-next
            onClick={handleNext}
          >
            {/* Next button icon */}
            <IoIosArrowForward className="w-8 h-8" />
          </button>
        </div>

        {/* CURRENT CAMPINGS */}
        <div className="flex flex-col h-full gap-5 ">
          {/* MAIN CAMPAIGN CARD */}
          {/* <div className="w-full lg:h-full h-3/4 rounded-lg bg-gradient-to-r from-[#f55f3c] to-[#f4f4f4]  "> */}
          <div className="w-full lg:h-full h-3/4 rounded-lg bg-[#EEF7FF]">
            {/* TEXT CONTENT */}
            <Link
              to={offer[0]?.title}
              className="grid grid-cols-12 h-full overflow-hidden items-center"
            >
              <div className=" py-6 pl-4 space-y-4 text-left col-span-8">
                <p className="text-xs text-gray-100 capitalize">
                  {offer[0]?.tags[1]}
                </p>
                <h3 className="md:text-3xl text-lg text-primary">Best Offer</h3>
                <Countdown expireDate={offer[0]?.tags[0]} />
                <button className="px-3 py-2 text-sm md:text-base text-white duration-300 rounded-lg bg-primary hover:bg-primary/50">
                  Buy Now
                </button>
              </div>
              <div className="col-span-4">
                <img
                  className=" h-full object-contain hover:scale-105 transition-all ease-in-out rounded-lg"
                  src={offer[0]?.bannerImage[0].url}
                  alt="offer"
                />
              </div>
            </Link>
          </div>

          {/* SUB CAMPAIGN CARDS */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* SUB CAMPAIGN CARD 1 */}
            <Link
              to={ad1?.link}
              className="relative w-full lg:h-[10rem] h-[160px]  overflow-hidden rounded-lg bg-gradient-to-l from-white to-primary"
            >
              <div className="absolute flex flex-col justify-center h-full p-4 space-y-4 content">
                <div>
                  <h3 className="text-lg font-bold text-white capitalize">
                    {ad1?.tags[1]}
                  </h3>
                  <p className="text-white capitalize">{ad1?.tags[0]}</p>
                </div>

                <button className="px-3 py-2 text-sm font-medium text-black duration-300 bg-white rounded-lg hover:bg-primary w-fit hover:text-white">
                  View Details
                </button>
              </div>
              <img
                className="object-right w-[55%] h-full absolute right-0"
                src={ad1?.url}
                alt="ad1"
              />
            </Link>

            {/* SUB CAMPAIGN CARD 2 */}
            <Link
              to={ad2?.link}
              className="lg:h-[10rem] h-[160px] overflow-hidden rounded-lg bg-gradient-to-r to-white from-[#4f9db8]  flex justify-between items-center"
            >
              <div className="flex flex-col items-center justify-center h-full ">
                <div className="px-5 space-y-4 content">
                  <div>
                    <h3 className="text-lg font-bold text-white capitalize ">
                      {ad2?.tags[1]}
                    </h3>
                    <p className="text-black capitalize font-medium">
                      {ad2?.tags[0]}
                    </p>
                  </div>

                  <button className="px-3 py-2 text-sm font-medium text-black duration-300 bg-white rounded-lg hover:bg-white/50 w-fit">
                    View Details
                  </button>
                </div>
              </div>
              <img className="right-0 h-full w-1/2" src={ad2?.url} alt="ad2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
