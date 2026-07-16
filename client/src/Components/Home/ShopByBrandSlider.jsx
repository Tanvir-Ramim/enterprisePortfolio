import { useState, useEffect } from "react";
import { SwiperSlide, Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/bundle";
import Api from "../../Axios/api";
import { Link } from "react-router-dom";

const ShopByBrandSlider = () => {
  const [brands, setBrands] = useState([]);
  // get brands
  const getBrand = async () => {
    try {
      const res = await Api.get("/brand/optimize");
      setBrands(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getBrand();
  }, []);
  return (
    <div className="container w-full md:h-40 md:p-4 px-4 mx-auto md:my-10 mt-5 md:px-0">
      <h1 className="my-2 lg:text-2xl text-xl font-medium text-primary ">
        Shop By Brand{" "}
      </h1>
      <Swiper
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 8,
            spaceBetween: 20,
          },
        }}
        autoplay={{
          delay: 1200,
          pauseOnMouseEnter: true,
        }}
        modules={[Autoplay]}
      >
        {brands?.length > 0 &&
          brands?.map((brand) => {
            return (
              <SwiperSlide
                key={brand?._id}
                className="sm:h-[120px] h-[100px] mt-5 bg-white shadow-md"
              >
                <Link to={`/shop/${brand?.brandName}/*`}>
                  <img
                    src={brand?.brandImage?.secure_url}
                    alt={brand?.brandName}
                    className="w-full h-full rounded-md  "
                  />
                </Link>
              </SwiperSlide>
            );
          })}
      </Swiper>
    </div>
  );
};

export default ShopByBrandSlider;
