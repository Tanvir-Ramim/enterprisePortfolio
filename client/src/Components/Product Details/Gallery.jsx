import { RxVideo } from "react-icons/rx";
import PropTypes from "prop-types";
import { memo } from "react";

const Gallery = memo(function Gallery({
  product,
  setSelectedImage,
  selectedImage,
}) {
  return (
    <div className="flex justify-center gap-2 mt-5">
      {product?.productImage?.map((image, i) => {
        return (
          <div
            key={i}
            className={`border-[1px]  sm:w-28 sm:h-28 w-20 h-20 cursor-pointer group relative overflow-hidden rounded-md ${
              selectedImage !== image?.secure_url
                ? "border-transparent"
                : " border-primary"
            }`}
            onClick={() => setSelectedImage(image?.secure_url)}
          >
            <img
              src={image?.secure_url}
              alt={product?.product_name}
              className="w-full h-full"
            />

            <div
              className={`absolute top-0 w-full h-full group-hover:visible bg-black/55 ${
                selectedImage === image?.secure_url ? "visible" : "invisible"
              }`}
            ></div>
          </div>
        );
      })}
      <div
        className={`border-[1px]  sm:w-28 sm:h-28 w-20 h-20 cursor-pointer group relative overflow-hidden rounded-md ${
          selectedImage !== product?.youtubeLink
            ? "border-transparent"
            : " border-primary"
        }`}
        onClick={() => setSelectedImage(product?.youtubeLink)}
      >
        <img
          src={`https://i.ytimg.com/vi_webp/${product?.youtubeLink}/0.webp`}
          alt="Video thumbnail"
          className="w-full h-full"
        />

        <div
          className={`absolute top-0  w-full h-full group-hover:visible  ${
            selectedImage === product?.youtubeLink ? "visible" : "invisible"
          }`}
        >
          <div className="flex items-center justify-center h-full ">
            <RxVideo className="text-white w-7 h-7" />
          </div>
        </div>
      </div>
    </div>
  );
});
Gallery.propTypes = {
  product: PropTypes.object,
  setSelectedImage: PropTypes.func,
  selectedImage: PropTypes.string,
};
export default Gallery;
