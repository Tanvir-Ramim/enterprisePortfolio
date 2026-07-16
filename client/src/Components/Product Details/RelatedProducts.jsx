import PropTypes from "prop-types";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/bundle";
import ProductCard from "../ProductCard";
import Api from "../../Axios/api";
import { memo, useEffect, useState } from "react";

const RelatedProducts = memo(function RelatedProducts({ product }) {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [page, setPage] = useState(1);

  // get related product
  const getRelatedProduct = async () => {
    try {
      const res = await Api.get(`/product/${product}?page=${page}&limit=${5}`);
      setRelatedProducts(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // effect
  useEffect(() => {
    getRelatedProduct();
  }, [page]);

  // Callback function to handle slide change
  const handleSlideChange = (swiper) => {
    // Update the active slide index
    if (swiper.realIndex === 4) {
      setPage((prev) => prev + 1);
    }
    // Log the active product data
  };

  return (
    <div className="container mx-auto mt-8 space-y-5 lg:mt-16">
      <div className="mx-3">
        <h4 className="text-xl font-medium text-btnPrimary lg:text-2xl">
          Related products
        </h4>
      </div>
      {relatedProducts?.length > 0 ? (
        <Swiper
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
          autoplay={{
            delay: 1200,
            pauseOnMouseEnter: true,
          }}
          modules={[Autoplay]}
          onSlideChange={(swiper) => handleSlideChange(swiper)} // Pass the callback function
        >
          {relatedProducts &&
            relatedProducts?.map((product) => {
              return (
                <SwiperSlide onClick={() => setPage(1)} key={product?._id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              );
            })}
        </Swiper>
      ) : (
        <p className="font-semibold text-red-600">No product to show</p>
      )}
    </div>
  );
});

RelatedProducts.propTypes = {
  product: PropTypes.object,
  reloadWindow: PropTypes.func,
};

export default RelatedProducts;
