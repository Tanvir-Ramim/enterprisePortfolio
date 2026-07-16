import PropTypes from "prop-types";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css/bundle";
import { RxCross2 } from "react-icons/rx";

const GalleryModal = ({ product, showGalleryModal, setShowGalleryModal }) => {
  return (
    <div
      className={`${
        showGalleryModal
          ? "fixed w-screen bg-black/90 min-h-screen z-50 -top-5 left-0"
          : ""
      } duration-300 overflow-hidden `}
    >
      {product?.productImage?.length > 0 && (
        <Swiper
          loop={true}
          navigation={true}
          slidesPerView={1}
          autoplay={{
            delay: 1200,
            pauseOnMouseEnter: true,
          }}
          modules={[Autoplay, Navigation]}
          className={`xl:w-[70rem] relative xl:h-[40rem] h-[25rem] xl:mt-14 lg:mt-[20%] md:mt-[30%] mt-[50%] rounded-md`}
        >
          {product?.productImage &&
            product?.productImage?.map((img, i) => {
              return (
                <SwiperSlide key={i}>
                  <img
                    src={img?.secure_url}
                    alt={`product image ${i + 1}`}
                    className="w-full h-full rounded-md"
                  />
                </SwiperSlide>
              );
            })}
        </Swiper>
      )}

      <RxCross2
        className="absolute lg:top-10 top-16 w-10 h-10 text-white lg:right-20 right-6 cursor-pointer"
        onClick={() => setShowGalleryModal(false)}
      />
    </div>
  );
};

GalleryModal.propTypes = {
  product: PropTypes.object,
  showGalleryModal: PropTypes.bool,
  setShowGalleryModal: PropTypes.func,
};
export default GalleryModal;
