import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Gallery from "../../Components/Product Details/Gallery";
import {
  FaCheck,
  FaInstagram,
  FaMinus,
  FaPlus,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { IoShuffleOutline } from "react-icons/io5";
import { IoIosHeartEmpty, IoIosExpand } from "react-icons/io";
import { FaSquareFacebook } from "react-icons/fa6";
import RelatedProducts from "../../Components/Product Details/RelatedProducts";
import useTitle from "../../Hooks/useTitle";
import Breadcrumbs from "../../Components/Breadcrumbs";
import Api from "../../Axios/api";
import { useDispatch } from "react-redux";
import { addToCart, addToWish, addToCompare } from "../../Redux/reduxSlice";
import GalleryModal from "../../Components/Product Details/GalleryModal";
import toast from "react-hot-toast";
import { Line } from "@nivo/line";

const ProductDetails = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [productQuantity, setProductQuantity] = useState(1);
  const [product, setProduct] = useState({});
  const { brandName, categoryName, productName } = useParams();
  const [selectedImage, setSelectedImage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useTitle(`Product Details: ${productName}`);

  // get product
  const getProduct = async () => {
    try {
      const res = await Api.get(
        `/product/${brandName}/${categoryName}/${productName}`
      );
      setProduct(res.data.data);
      setSelectedImage(res.data.data?.productImage[0]?.secure_url);
    } catch (error) {
      console.error(error);
    }
  };

  // function for the mouse hover
  const handleMouseHover = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();

    // calculate the (x,y) position base on the cursor
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setPosition({ x, y });

    // set cursor position
    setCursorPosition({ x: e.pageX - left, y: e.pageY - top });
  };

  const reloadWindow = () => {
    window.location.reload();
  };

  // effect
  useEffect(() => {
    getProduct();
  }, [brandName, categoryName, productName]);

  let [description, setDescription] = useState(true);
  let [details, setDetails] = useState(false);
  let [review, setReview] = useState(false);
  let handledescriptoin = () => {
    setDescription(true);
    setDetails(false);
    setReview(false);
  };
  let handledetails = () => {
    setDescription(false);
    setDetails(true);
    setReview(false);
  };
  let handleReview = () => {
    setDescription(false);
    setDetails(false);
    setReview(true);
  };
  return (
    <div className="container mx-auto mt-5 space-y-5">
      <div className="mx-3 lg:ml-52">
        <Breadcrumbs
          prevPath={`shop/${brandName}/${categoryName}`}
          path={`/product-details/${brandName}/${categoryName}/${productName}`}
        />
      </div>
      <div className="flex flex-col justify-center lg:flex-row gap-y-5">
        <div className="flex flex-col items-center">
          <div className="relative">
            {selectedImage === product?.youtubeLink ? (
              <iframe
                src={`https://www.youtube.com/embed/${selectedImage}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write;encrypted-media;  gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="sm:w-[560px] sm:h-[560px] w-[371px] mx-auto h-[371px] rounded-md shadow-lg"
              ></iframe>
            ) : (
              <div
                onMouseEnter={() => setShowMagnifier(true)}
                onMouseLeave={() => setShowMagnifier(false)}
                onMouseMove={handleMouseHover}
                className="xl:w-[560px] w-[280px] sm:h-[560px] h-[350px] shadow-lg border-[1px] mx-3 relative cursor-crosshair overflow-hidden rounded-md md:p-[100px] p-0"
              >
                <img
                  src={selectedImage}
                  alt="product image"
                  className="w-full h-full"
                />
                {showMagnifier && (
                  <div
                    style={{
                      position: "absolute",
                      zIndex: 100,
                      left: `${cursorPosition.x - 100}px`,
                      top: `${cursorPosition.y - 100}px`,
                      pointerEvents: "none",
                    }}
                  >
                    <div
                      className="border-2 rounded-full shadow-lg w-36 h-36 sm:w-52 sm:h-52"
                      style={{
                        backgroundImage: `url(${selectedImage})`,
                        backgroundPosition: `${position.x}% ${position.y}%`,
                      }}
                    ></div>
                  </div>
                )}
              </div>
            )}

            {/* expand icon */}
            <div>
              <div
                onClick={() => setShowGalleryModal(true)}
                className="absolute left-4 bottom-2 shadow-lg backdrop-blur-md bg-gray-50/85 rounded-md cursor-pointer group"
              >
                <IoIosExpand className="w-10 h-10 group-hover:scale-110 duration-300" />
              </div>
            </div>
          </div>

          <div>
            <Gallery
              selectedImage={selectedImage}
              product={product}
              setSelectedImage={setSelectedImage}
              // extractYouTubeVideoId={extractYouTubeVideoId}
            />
          </div>
        </div>
        {/* product detail */}
        <div className="w-full space-y-8 xl:w-auto">
          <div className="border-[1px] p-5 shadow-lg lg:h-[560px] mx-3 bg-white rounded-md flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="text-lg font-bold lg:text-2xl text-btnPrimary">
                {product?.productName}
              </h2>
              <p className="text-base font-semibold text-gray-500 capitalize">
                {product?.brandName}
              </p>
              <p className="text-lg font-semibold text-btnPrimary capitalize">
                {product?.categoryName}
              </p>
            </div>
            <div className="flex items-center gap-2 mb-5">
              <p
                className={`lg:text-xl text-base font-semibold text-gray-500 ${
                  product?.discount > 0 && "line-through"
                }`}
              >
                Tk. {product?.price + product?.discount}.00
              </p>

              {product?.discount > 0 && (
                <p className="text-base font-semibold lg:text-xl text-primary">
                  Tk. {product?.price}.00
                </p>
              )}
            </div>
            <hr />

            <div className="mt-3">
              <ul className="list-disc list-inside">
                {product?.features?.map((detail, index) => {
                  return <li key={index}>{detail}</li>;
                })}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-red-600">
                {product?.stock > 0 ? (
                  <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FaCheck className="w-4 h-4 text-primary" />
                    In stock
                  </span>
                ) : (
                  "Out of stock"
                )}
              </p>
            </div>

            <div className="flex items-center justify-between gap-[0.4rem] md:gap-3 lg:gap-3 mt-5 mb-5">
              <div className="flex gap-1 lg:gap-4">
                <button
                  disabled={productQuantity === 1}
                  onClick={() =>
                    productQuantity !== 1 &&
                    setProductQuantity(productQuantity - 1)
                  }
                >
                  <FaMinus className="w-3 h-3 md:w-auto lg:w-auto md:h-auto lg:h-auto" />
                </button>

                <input
                  type="number"
                  disabled
                  value={productQuantity}
                  onChange={(e) => {
                    if (e.target.value == 0) {
                      return;
                    }
                    setProductQuantity(Number(e.target.value));
                  }}
                  className="w-12 sm:w-16 px-2 md:px-4 lg:px-4 py-2 text-sm md:text-lg lg:text-lg font-semibold text-gray-600 outline-none border-[1px] "
                />
                <button onClick={() => setProductQuantity(productQuantity + 1)}>
                  <FaPlus className="w-3 h-3 md:w-auto lg:w-auto md:h-auto lg:h-auto" />
                </button>
              </div>

              <div className="space-x-3 space-y-3">
                <button
                  disabled={product?.stock === 0}
                  className={`px-3 py-3 md:px-8 lg:px-10  hover:text-white transition-all duration-300 group cursor-pointer shadow-lg text-xs md:text-lg lg:text-lg  group-hover:text-white font-bold  whitespace-nowrap rounded-md
                    bg-btnPrimary hover:bg-primary text-white disabled:bg-primary/55 disabled:cursor-not-allowed
                `}
                  onClick={() =>
                    dispatch(
                      addToCart({
                        item: {
                          productCoupon: product?.productCoupon,
                          productOccasionally: product?.productOccasionally,
                          _id: product?._id,
                          productName: product?.productName,
                          SKU: product?.SKU,
                          price: product?.price,
                          discount: product?.discount,
                          stock: product?.stock,
                          productImage: product?.productImage[0]?.secure_url,
                          weight: product?.weight,
                          tags: product?.tags,
                          saleCount: product?.saleCount,
                          categoryName: product?.categoryName,
                          brandName: product?.brandName,
                          isProductCoupon: product?.isProductCoupon,
                          isProductOccasion: product?.isProductOccasion,
                          status: product?.status,
                        },
                        quantity: productQuantity,
                        isCouponApplied: false,
                      })
                    )
                  }
                >
                  Add to cart
                </button>
                <button
                  onClick={() => {
                    dispatch(
                      addToCart({
                        item: {
                          productCoupon: product?.productCoupon,
                          productOccasionally: product?.productOccasionally,
                          _id: product?._id,
                          productName: product?.productName,
                          SKU: product?.SKU,
                          price: product?.price,
                          discount: product?.discount,
                          stock: product?.stock,
                          productImage: product?.productImage[0]?.secure_url,
                          weight: product?.weight,
                          tags: product?.tags,
                          saleCount: product?.saleCount,
                          categoryName: product?.categoryName,
                          brandName: product?.brandName,
                          isProductCoupon: product?.isProductCoupon,
                          isProductOccasion: product?.isProductOccasion,
                          status: product?.status,
                        },
                        quantity: productQuantity,
                        isCouponApplied: false,
                      })
                    );
                    toast.success("Product added to cart");
                    navigate("/cart");
                  }}
                  disabled={product?.stock === 0}
                  className={`px-3 py-3 md:px-8 lg:px-10 hover:text-white transition-all duration-300 group cursor-pointer shadow-lg text-xs md:text-lg lg:text-lg  group-hover:text-white font-bold  whitespace-nowrap rounded-md
                    bg-primary hover:bg-btnPrimary text-white disabled:bg-btnPrimary/55 disabled:cursor-not-allowed
                `}
                >
                  Buy now
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <p className="font-semibold">Tags:</p>{" "}
              <div className="flex flex-wrap items-center gap-2">
                {product?.tags?.map((tag, i) => (
                  <Link
                    to={`/promotions?tag=${tag}`}
                    key={i}
                    className="gap-2 text-xs rounded-md lg:text-sm odd:bg-gray-500 odd:text-white odd:px-4 odd:py-2 even:bg-gray-800 even:text-white even:px-4 even:py-2"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
            <hr />

            <div className="flex flex-wrap items-center justify-between mt-5 gap-y-5">
              <div className="flex items-center gap-3">
                <div
                  onClick={() =>
                    dispatch(
                      addToCompare({
                        _id: product?._id,
                        categoryName: product?.categoryName,
                        productName: product?.productName,
                      })
                    )
                  }
                  className="flex items-center gap-1 cursor-pointer"
                >
                  <IoShuffleOutline className="w-6 h-6" />
                  <p className="text-sm font-semibold">Compare</p>
                </div>
                <div
                  onClick={() => dispatch(addToWish(product))}
                  className="flex items-center gap-1 cursor-pointer"
                >
                  <IoIosHeartEmpty className="w-6 h-6" />
                  <p className="text-sm font-semibold">Add to wishlist</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold">Share:</p>
                <div>
                  {" "}
                  <div className="flex items-center gap-3">
                    <a href="" target="_blank" rel="noreferrer">
                      <FaSquareFacebook className="w-6 h-6" />
                    </a>
                    <a href="" target="_blank" rel="noreferrer">
                      <FaWhatsapp className="w-6 h-6" />
                    </a>
                    <a href="" target="_blank" rel="noreferrer">
                      <FaTwitter className="w-6 h-6" />
                    </a>
                    <a href="" target="_blank" rel="noreferrer">
                      <FaYoutube className="w-6 h-6" />
                    </a>
                    <a href="" target="_blank" rel="noreferrer">
                      <FaInstagram className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 mx-3 mt-8 bg-white rounded-md shadow-lg lg:p-5">
        <div className="flex gap-5">
          <h4
            className="text-xl font-normal border-b sm:text-2xl capitalize"
            onClick={() => handledescriptoin()}
          >
            Description
          </h4>
          <h4
            className="text-xl font-normal border-b sm:text-2xl capitalize"
            onClick={() => handledetails()}
          >
            product details
          </h4>
          <h4
            className="text-xl font-normal border-b sm:text-2xl capitalize"
            onClick={() => handleReview()}
          >
            review
          </h4>
        </div>

        {description &&
          product?.description?.map((des) => (
            <div
              key={des?._id}
              className="mt-5 text-sm lg:text-base shadow-lg rounded-md p-3"
            >
              <h6 className="font-semibold">{des?.title}</h6>
              <p>{des?.description}</p>
            </div>
          ))}
        {details &&
          product?.description?.map((des) => (
            <div
              key={des?._id}
              className="mt-5 text-sm lg:text-base shadow-lg rounded-md p-3"
            >
              <h6 className="font-semibold">{des?.title}</h6>
              <p>{des?.description}</p>
            </div>
          ))}
        {review &&
          product?.description?.map((des) => (
            <div
              key={des?._id}
              className="mt-5 text-sm lg:text-base shadow-lg rounded-md p-3"
            >
              <h6 className="font-semibold">{des?.title}</h6>
              <p>{des?.description}</p>
            </div>
          ))}
      </div>

      {/* related products */}
      <div>
        <RelatedProducts product={categoryName} reloadWindow={reloadWindow} />
      </div>

      {/* gallery modal */}
      {showGalleryModal ? (
        <>
          <GalleryModal
            product={product}
            showGalleryModal={showGalleryModal}
            setShowGalleryModal={setShowGalleryModal}
          />
        </>
      ) : null}
    </div>
  );
};

export default ProductDetails;
