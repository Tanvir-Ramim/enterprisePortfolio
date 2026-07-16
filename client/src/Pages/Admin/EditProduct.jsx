import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { RxCross1 } from "react-icons/rx";
import { useParams } from "react-router-dom";
import Api from "../../Axios/api";

const EditProduct = () => {
  const [features, setFeatures] = useState([]);
  const [descriptions, setDescriptions] = useState([]);
  const [tags, setTags] = useState([]);
  const [showName, setShowName] = useState();
  const [couponCode, setCouponCode] = useState([]);
  const [couponDiscount, setCouponDiscount] = useState([]);
  const [expireDate, setExpireDate] = useState("");
  const [featureValue, setFeatureValue] = useState("");
  const [tagValue, setTagValue] = useState("");
  const [couponDiscountValue, setCouponDiscountValue] = useState("");
  const [occasionValues, setOccasionValues] = useState({
    occasionName: "",
    offerPrice: "",
    expireDate: "",
  });
  const [descriptionValues, setDescriptionValues] = useState({
    title: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm();
  const { brandName, categoryName, productName } = useParams();
  const [product, setProduct] = useState({});
  const offerValue = watch("offer", "");

  const getSingleProduct = async () => {
    try {
      const res = await Api.get(
        `/product/${brandName}/${categoryName}/${productName}`
      );
      setProduct(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // console.log(product);
  // form data
  const handleData = async (data) => {
    console.log(data);
    try {
      setLoading(true);
      if (couponCode.length !== couponDiscount.length) {
        toast.error(
          "Coupon code length and coupon discount lengths must be the same"
        );
        setLoading(false);
        return;
      }

      const productUp = {
        price: +data.price ? +data.price : product?.price,
        discount: +data.discount ? +data.discount : product?.discount,
        features: features.length !== 0 ? features : product?.features,
        description:
          descriptions.length !== 0 ? descriptions : product?.description,
        stock: +data.stock ? +data.stock : product?.stock,
        weight: +data.weight ? +data.weight : product?.weight,
        tags: tags.length !== 0 ? tags : product?.tags,
        isProductOccasion: offerValue === "Occasionally" ? true : false,
        isProductCoupon: offerValue === "Coupon" ? true : false,
        productCoupon: {
          couponCode:
            couponCode.length !== 0
              ? couponCode
              : product?.productCoupon?.couponCode,
          couponDiscount:
            couponDiscount.length !== 0
              ? couponDiscount
              : product?.productCoupon?.couponDiscount,
          expireDate:
            expireDate !== ""
              ? expireDate
              : product?.productCoupon?.expireDate
              ? product?.productCoupon?.expireDate
              : "2024-04-17",
        },
        productOccasionally: {
          occasionName:
            occasionValues.occasionName !== ""
              ? occasionValues.occasionName
              : product?.productOccasionally?.occasionName,
          offerPrice:
            occasionValues.offerPrice !== ""
              ? occasionValues.offerPrice
              : product?.productOccasionally?.offerPrice
              ? product?.productOccasionally?.offerPrice
              : 0,
          expireDate:
            occasionValues.expireDate !== ""
              ? occasionValues.expireDate
              : product?.productOccasionally?.expireDate
              ? product?.productOccasionally?.expireDate
              : "2024-04-17",
        },
      };

      const formData = new FormData();
      showName?.forEach((image) => {
        formData.append("productImage", image);
      });

      // Append each property of the product object to FormData
      for (const key in productUp) {
        if (key === "productCoupon") {
          productUp?.productCoupon?.couponCode?.forEach((code) => {
            formData.append("productCoupon[couponCode][]", code);
          });
          productUp?.productCoupon?.couponDiscount?.forEach((discount) => {
            formData.append("productCoupon[couponDiscount][]", discount);
          });
          formData.append(
            "productCoupon[expireDate]",
            productUp?.productCoupon?.expireDate
          );
        } else if (key === "productOccasionally") {
          formData.append(
            "productOccasionally[occasionName]",
            productUp?.productOccasionally?.occasionName
          );
          formData.append(
            "productOccasionally[offerPrice]",
            productUp?.productOccasionally?.offerPrice
          );
          formData.append(
            "productOccasionally[expireDate]",
            productUp?.productOccasionally?.expireDate
          );
        } else if (Array.isArray(productUp[key]) && key === "description") {
          productUp?.description?.forEach((desc, index) => {
            formData.append(`description[${index}][title]`, desc?.title);
            formData.append(
              `description[${index}][description]`,
              desc?.description
            );
          });
        } else {
          formData.append(key, productUp[key]);
        }
      }
      const res = await axios.patch(
        `http://localhost:8080/lunar/api/v1/product/${product?.brandName}/${product?.categoryName}/${product?.productName}`,
        formData
      );

      if (res.status === 200) {
        toast.success("Product updated successfully");
      }
      setFeatures([]);
      setDescriptions([]);
      setTags([]);
      setShowName([]);
      setCouponCode([]);
      setCouponDiscount([]);
      setOccasionValues({
        occasionName: "",
        offerPrice: "",
        expireDate: "",
      });
      setExpireDate("");
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
    reset();
  };

  // description values
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setDescriptionValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };

  // occasionally offer values
  const handleOccasionOffer = (event) => {
    const { name, value } = event.target;
    setOccasionValues((prevValues) => ({
      ...prevValues,
      [name]: name === "offerPrice" ? +value : value,
    }));
  };

  // remove single feature
  const removeFeature = (idx) => {
    const feature = features.filter((_, id) => id !== idx);
    setFeatures(feature);
  };

  // remove single description
  const removeDescription = (idx) => {
    const feature = descriptions.filter((_, id) => id !== idx);
    setDescriptions(feature);
  };

  // coupon generation
  const generateRandomCode = () => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const codeLength = 8; // You can adjust the length of the code as needed
    let code = "";
    for (let i = 0; i < codeLength; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      code += characters.charAt(randomIndex);
    }
    const generatedCode = product?.SKU
      ? product?.SKU + "-" + code.slice(0, 2)
      : code;
    setCouponCode([...couponCode, generatedCode]);
  };

  useEffect(() => {
    getSingleProduct();
  }, [brandName, categoryName, productName]);
  return (
    <div className="container mx-auto mt-10">
      <h3 className="text-2xl font-semibold">Edit product</h3>
      <form
        onSubmit={handleSubmit(handleData)}
        className="flex flex-col items-start w-[90rem] gap-5 mt-5"
      >
        <div className="flex items-center w-full gap-5">
          <div className="w-full space-y-5">
            <h5 className="text-lg font-semibold">Select a brand</h5>
            <input
              type="text"
              defaultValue={brandName}
              disabled
              className="w-full border-[1px] p-4 rounded-md"
            />
          </div>

          <div className="w-full space-y-5">
            <h5 className="text-lg font-semibold">Select a category</h5>
            <input
              type="text"
              defaultValue={categoryName}
              disabled
              className="w-full border-[1px] p-4 rounded-md"
            />
          </div>
        </div>

        <div className="w-full space-y-5">
          <div className="flex items-center w-full gap-5">
            <div className="w-full space-y-5">
              <h5 className="text-lg font-semibold">Product name</h5>
              <input
                type="text"
                className="w-full p-4 outline-none border-[1px] rounded-md"
                placeholder="Product Name"
                disabled
                defaultValue={productName}
              />
            </div>
            <div className="w-full space-y-5">
              <h5 className="text-lg font-semibold">SKU</h5>
              <input
                defaultValue={product?.SKU}
                disabled
                type="text"
                className="w-full p-4 outline-none border-[1px] rounded-md"
                placeholder="sku"
              />
            </div>
          </div>

          <div className="flex w-full gap-5">
            <div className="w-full space-y-5 border-[1px] shadow-lg p-3 rounded-md">
              <h5 className="text-lg font-semibold">Add features</h5>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={featureValue}
                  onChange={(e) => setFeatureValue(e.target.value)}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Feature"
                />
                <div
                  onClick={() => (
                    setFeatures([...features, featureValue]),
                    setFeatureValue("")
                  )}
                  className="px-5 py-4 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
                >
                  Add
                </div>
              </div>
              {/* old features */}
              <ul
                className={`list-disc list-inside overflow-auto shadow-inner space-y-3 ${
                  product?.features?.length > 0
                    ? "h-[10rem] border-[1px] p-3"
                    : "h-0"
                }`}
              >
                {product?.features?.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between p-2 font-medium text-red-600 bg-white rounded-md shadow-lg"
                  >
                    {feat}
                  </li>
                ))}
              </ul>
              {/* new features */}
              <ul
                className={`list-disc list-inside overflow-auto shadow-inner space-y-3 ${
                  features?.length > 0 ? "h-[10rem] border-[1px] p-3" : "h-0"
                }`}
              >
                {features?.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between p-2 bg-white rounded-md shadow-lg"
                  >
                    {feat}
                    <RxCross1
                      onClick={() => removeFeature(idx)}
                      className="w-5 h-5 text-red-600 cursor-pointer"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full space-y-5 border-[1px] shadow-lg p-3 rounded-md">
              <h5 className="text-lg font-semibold">Add descriptions</h5>
              <div className="flex flex-col items-center gap-2">
                <input
                  type="text"
                  name="title"
                  value={descriptionValues.title}
                  onChange={handleInputChange}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Title"
                />
                <textarea
                  cols="30"
                  rows="2"
                  name="description"
                  value={descriptionValues.description}
                  onChange={handleInputChange}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Description"
                />
                <div
                  onClick={() => (
                    setDescriptions([...descriptions, descriptionValues]),
                    setDescriptionValues({ title: "", description: "" })
                  )}
                  className="w-full px-5 py-4 text-center text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
                >
                  Add
                </div>
              </div>

              {/* old descriptions */}
              <div
                className={`list-disc list-inside overflow-auto p-3 space-y-3 ${
                  product?.description?.length > 0
                    ? "h-[10rem] border-[1px] shadow-inner"
                    : "h-0"
                }`}
              >
                {product?.description?.map((descript, idx) => (
                  <div
                    key={idx}
                    className="relative w-full p-2 bg-white rounded-md shadow-lg"
                  >
                    <div className="mt-5">
                      <p className="font-semibold text-red-600">
                        {descript.title}
                      </p>
                      <p className="text-sm text-red-600">
                        {descript.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* new descriptions */}
              <div
                className={`list-disc list-inside overflow-auto p-3 space-y-3 ${
                  descriptions?.length > 0
                    ? "h-[10rem] border-[1px] shadow-inner"
                    : "h-0"
                }`}
              >
                {descriptions?.map((descript, idx) => (
                  <div
                    key={idx}
                    className="relative w-full p-2 bg-white rounded-md shadow-lg"
                  >
                    <div className="mt-5">
                      <p className="font-semibold">{descript.title}</p>
                      <p className="text-sm">{descript.description}</p>
                    </div>
                    <RxCross1
                      onClick={() => removeDescription(idx)}
                      className="absolute w-4 h-4 text-red-600 cursor-pointer right-1 top-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full gap-5">
            <div className="w-full space-y-5 border-[1px] shadow-lg p-3 rounded-md">
              <div className="flex items-center justify-between">
                <label className="font-semibold">Stock</label>
                <input
                  defaultValue={product?.stock}
                  type="number"
                  {...register("stock")}
                  className=" p-4 outline-none border-[1px] rounded-md"
                  placeholder="Stock"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="font-semibold">
                  Price <span className="text-sm font-normal">(Tk)</span>
                </label>
                <input
                  defaultValue={product?.price}
                  type="number"
                  {...register("price")}
                  className="p-4 outline-none border-[1px] rounded-md"
                  placeholder="Price"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="font-semibold">
                  Discount <span className="text-sm font-normal">(Tk)</span>
                </label>
                <input
                  defaultValue={product?.discount}
                  type="number"
                  {...register("discount")}
                  className="p-4 outline-none border-[1px] rounded-md"
                  placeholder="Discount"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="font-semibold">
                  Weight <span className="text-sm font-normal">(kg)</span>
                </label>
                <input
                  defaultValue={product?.weight}
                  type="text"
                  {...register("weight")}
                  className=" p-4 outline-none border-[1px] rounded-md"
                  placeholder="Weight (kg)"
                  required
                />
              </div>
            </div>
            <div className="w-full space-y-5 border-[1px] shadow-lg p-3 rounded-md">
              <h5 className="text-lg font-semibold">Add tags</h5>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={tagValue}
                  onChange={(e) => setTagValue(e.target.value)}
                  className="w-full p-4 outline-none border-[1px] rounded-md"
                  placeholder="Tag"
                />
                <div
                  onClick={() => {
                    if (tags?.length === 3) {
                      toast.error("You can not add more than 3 tags");
                      return;
                    }
                    setTags([...tags, tagValue]), setTagValue("");
                  }}
                  className="px-5 py-4 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
                >
                  Add
                </div>
              </div>
              {/* old tags */}
              <div
                className={`overflow-auto flex gap-3 items-center flex-wrap ${
                  product?.tags?.length > 0
                    ? "h-[4.5rem] border-[1px] shadow-inner p-2"
                    : "h-0"
                }`}
              >
                {product?.tags?.map((tag, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-2 bg-white rounded-md shadow-lg"
                  >
                    <p className="font-medium text-red-600">{tag}</p>
                  </div>
                ))}
              </div>
              {/* new tags */}
              <div
                className={`overflow-auto flex gap-3 items-center flex-wrap ${
                  tags?.length > 0
                    ? "h-[4.5rem] border-[1px] shadow-inner p-2"
                    : "h-0"
                }`}
              >
                {tags?.map((tag, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-2 bg-white rounded-md shadow-lg"
                  >
                    <p>{tag}</p>
                    <RxCross1
                      onClick={() => {
                        const filteredTag = tags.filter((_, id) => id !== idx);
                        setTags(filteredTag);
                      }}
                      className="w-4 h-4 text-red-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full gap-5">
            <div className="w-full p-3 border rounded-md shadow-lg border-black/5">
              <div className="">
                <label htmlFor="file6">
                  <div className="flex flex-col items-center justify-center gap-8 p-10 border border-dashed rounded-lg border-black/50">
                    <svg
                      width={35}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="white"
                    >
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <g id="Complete">
                          <g id="upload">
                            {" "}
                            <g>
                              <path
                                d="M3,12.3v7a2,2,0,0,0,2,2H19a2,2,0,0,0,2-2v-7"
                                fill="none"
                                stroke="#2E2E30"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                              ></path>
                              <g>
                                {" "}
                                <polyline
                                  data-name="Right"
                                  fill="none"
                                  id="Right-2"
                                  points="7.9 6.7 12 2.7 16.1 6.7"
                                  stroke="black"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                ></polyline>{" "}
                                <line
                                  fill="none"
                                  stroke="black"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  x1="12"
                                  x2="12"
                                  y1="16.3"
                                  y2="4.8"
                                ></line>
                              </g>
                            </g>
                          </g>
                        </g>
                      </g>
                    </svg>
                    <div className="px-4 py-2 mx-auto font-medium text-white duration-300 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-950">
                      Browse
                    </div>
                  </div>
                </label>
                <input
                  onChange={(e) => {
                    const selectedImages = Array.from(e.target.files);
                    setShowName(selectedImages);
                  }}
                  multiple
                  className="hidden"
                  id="file6"
                  type="file"
                />

                <div>
                  {showName?.map((perFile, idx) => (
                    <div
                      className="flex items-center justify-between pt-4"
                      key={idx}
                    >
                      <div className="flex items-center gap-4">
                        <div className="">
                          <svg
                            width={45}
                            viewBox="-3 0 32 32"
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            fill="#000000"
                          >
                            <g strokeWidth="0"></g>
                            <g strokeLinecap="round" strokeLinejoin="round"></g>
                            <g>
                              <g
                                id="Page-1"
                                stroke="none"
                                strokeWidth="1"
                                fill="none"
                                fillRule="evenodd"
                              >
                                <g
                                  id="Icon-Set"
                                  transform="translate(-154.000000, -99.000000)"
                                  fill="#000000"
                                >
                                  <path
                                    d="M174,107 C172.896,107 172,106.104 172,105 L172,101 L178,107 L174,107 L174,107 Z M178,127 C178,128.104 177.104,129 176,129 L158,129 C156.896,129 156,128.104 156,127 L156,103 C156,101.896 156.896,101 158,101 L169.972,101 C169.954,103.395 170,105 170,105 C170,107.209 171.791,109 174,109 L178,109 L178,127 L178,127 Z M172,99 L172,99.028 C171.872,99.028 171.338,98.979 170,99 L158,99 C155.791,99 154,100.791 154,103 L154,127 C154,129.209 155.791,131 158,131 L176,131 C178.209,131 180,129.209 180,127 L180,109 L180,107 L172,99 L172,99 Z"
                                    id="file-document"
                                  ></path>
                                </g>
                              </g>
                            </g>
                          </svg>
                        </div>
                        <div className="space-y-1">
                          <p className="flex items-center gap-px font-medium">
                            <span className="truncate ">{perFile?.name}</span>
                          </p>
                          <p className="text-gray-600">
                            <span>{(perFile?.size / 1024).toFixed(1)} KB</span>{" "}
                            <span className="mr-4 text-gray-500">
                              ({perFile?.type})
                            </span>
                          </p>
                        </div>
                      </div>
                      <RxCross1
                        onClick={() => {
                          const filteredImage = showName.filter(
                            (_, id) => id !== idx
                          );
                          setShowName(filteredImage);
                        }}
                        className="w-4 h-4 text-red-600 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                {product?.productImage?.map((image, i) => (
                  <img
                    src={image.url}
                    alt="product image"
                    key={i}
                    className="w-20 h-20 rounded-md border-[1px] shadow-lg p-2"
                  />
                ))}
              </div>
            </div>
            <div className="w-full space-y-5 border-[1px] shadow-lg p-3 h-auto rounded-md">
              <label className="text-lg font-semibold">Video link id</label>
              <input
                defaultValue={product?.youtubeLink}
                type="text"
                className="w-full p-4 outline-none border-[1px] rounded-md"
                placeholder="Video link"
                disabled
              />
            </div>
          </div>

          <div className="flex w-full gap-5">
            <div
              className={`${
                offerValue === "Select an offer" || offerValue === ""
                  ? "w-1/2"
                  : "w-full"
              } p-3 space-y-5 bg-white rounded-md shadow-lg`}
            >
              <h5 className="text-lg font-semibold">Select an offer</h5>
              <select
                name="offer"
                defaultValue="Select an offer"
                className={`w-full p-4 outline-none border-[1px] rounded-md`}
                {...register("offer")}
                required
              >
                <option disabled>Select an offer</option>
                <option value="Coupon">Coupon</option>
                <option value="Occasionally">Occasionally</option>
              </select>
            </div>
            {offerValue === "Coupon" && (
              <div className="w-full p-5 space-y-3 bg-white rounded-md shadow-lg">
                <h6 className="text-lg font-semibold text-emerald-700 bg-gray-50 p-4 rounded-md shadow-lg">
                  Coupon offer
                </h6>
                <hr />
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center justify-between w-full">
                    <p className="font-semibold">Coupon code</p>
                    <div
                      onClick={generateRandomCode}
                      className="py-3 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950 px-9"
                    >
                      Generate code
                    </div>
                  </div>
                  {/* old coupon codes */}
                  <div
                    className={`${
                      product?.productCoupon?.couponCode?.length > 0
                        ? "bg-white p-2"
                        : ""
                    } rounded-md shadow-lg flex items-center gap-3`}
                  >
                    {product?.productCoupon?.couponCode?.map((code, idx) => (
                      <p key={idx} className="font-medium text-red-600">
                        {code}
                      </p>
                    ))}
                  </div>

                  {/* new coupon codes */}
                  <div
                    className={`${
                      couponCode?.length > 0 ? "bg-white p-2" : ""
                    } rounded-md shadow-lg flex items-center gap-3`}
                  >
                    {couponCode?.map((code, idx) => (
                      <p key={idx}>{code}</p>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Coupon discount</p>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={couponDiscountValue}
                        onChange={(e) =>
                          setCouponDiscountValue(+e.target.value)
                        }
                        className="w-full px-4 py-2 outline-none border-[1px] rounded-md"
                      />
                      <div
                        onClick={() => (
                          setCouponDiscount([
                            ...couponDiscount,
                            couponDiscountValue,
                          ]),
                          setCouponDiscountValue("")
                        )}
                        className="px-5 py-2 text-white duration-300 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-950"
                      >
                        Add
                      </div>
                    </div>
                    {/* old coupon discount */}
                    <div
                      className={`${
                        product?.productCoupon?.couponDiscount?.length > 0
                          ? "bg-white p-2"
                          : ""
                      } rounded-md shadow-lg flex items-center gap-2`}
                    >
                      {product?.productCoupon?.couponDiscount?.map(
                        (dis, idx) => (
                          <p key={idx} className="font-medium text-red-600">
                            {dis}
                          </p>
                        )
                      )}
                    </div>
                    {/* new coupon discount */}
                    <div
                      className={`${
                        couponDiscount?.length > 0 ? "bg-white p-2" : ""
                      } rounded-md shadow-lg flex items-center gap-2`}
                    >
                      {couponDiscount?.map((dis, idx) => (
                        <p key={idx}>{dis}</p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Expire date</p>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-medium text-red-600">
                      {product?.productCoupon?.expireDate?.slice(0, 10)}
                    </p>
                    <input
                      type="date"
                      onChange={(e) => setExpireDate(e.target.value)}
                      className=" px-4 py-2 outline-none border-[1px] rounded-md"
                    />
                  </div>
                </div>
              </div>
            )}
            {offerValue === "Occasionally" && (
              <div className="w-full p-5 space-y-3 bg-white rounded-md shadow-lg">
                <h6 className="text-lg font-semibold text-rose-700 bg-gray-50 p-4 rounded-md shadow-lg">
                  Occasion offer
                </h6>
                <hr />
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center justify-between w-full">
                    <p className="font-semibold">Occasion name</p>
                    <input
                      defaultValue={product?.productOccasionally?.occasionName}
                      type="text"
                      name="occasionName"
                      // value={occasionValues.occasionName}
                      onChange={handleOccasionOffer}
                      className="px-4 py-2 outline-none border-[1px] rounded-md"
                      placeholder="Occasion name"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">
                    Offer price{" "}
                    <span className="text-sm font-normal">(Tk)</span>
                  </p>
                  <input
                    defaultValue={product?.productOccasionally?.offerPrice}
                    type="number"
                    name="offerPrice"
                    // value={occasionValues.offerPrice}
                    onChange={handleOccasionOffer}
                    className="px-4 py-2 outline-none border-[1px] rounded-md"
                    placeholder="Offer price"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Expire date</p>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-medium text-red-600">
                      {product?.productOccasionally?.expireDate?.slice(0, 10)}
                    </p>
                    <input
                      type="date"
                      name="expireDate"
                      value={occasionValues.expireDate}
                      onChange={handleOccasionOffer}
                      className=" px-4 py-2 outline-none border-[1px] rounded-md"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <button className="border-[1px] py-3 w-1/2 rounded-md font-semibold hover:bg-gradient-to-tl hover:from-purple-700 hover:to-pink-500 hover:text-white shadow-lg">
          {loading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
