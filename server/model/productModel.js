const mongoose = require("mongoose");
const { Schema } = mongoose;
const validator = require("validator");
const mongoosePaginate = require("mongoose-paginate-v2");
//*####### validation start##########/
// tag
const tagsLengthValidator = function (value) {
  return value.length < 4;
};
// image
const imageValidation = function (value) {
  return value.length < 4;
};
//*####### validation end##########/
const productSchema = new Schema(
  {
    productName: {
      type: String,
      required: true,
    },
    SKU: { type: String, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    features: [String],
    description: { type: [{ title: String, description: String }] },
    stock: { type: Number, required: true, default: 0 },

    status: {
      type: String,
      default: function () {
        if (this.stock > 0 && this.stock < 10) {
          return "stock-low";
        }

        if (this.stock === 0) {
          return "out-of-stock";
        }

        return "in-stock";
      },
    },

    productImage: {
      type: [
        {
          public_id: String,
          url: String,
          secure_url: String,
        },
      ],
      // required: [true, "Please provide at least one image"],
      // validate: [imageValidation, "Image array length must be less than 4"],
    },
    youtubeLink: {
      type: String,
      set: function (link) {
        const regex =
          /(?:\?v=|\/embed\/|\/watch\?v=|\/v\/|\/e\/|youtu.be\/)([a-zA-Z0-9_-]+)/;
        const match = link.match(regex);
        if (match && match[1]) {
          return match[1]; // Return the extracted video ID
        }
        return ""; // Return empty string if no match found
      },
      default: "",
    },
    weight: { type: Number, default: 0 },
    tags: {
      type: [String],
      default: [],
      validate: [tagsLengthValidator, "Tags array length must be less than 4"],
    },
    saleCount: { type: Number, default: 0 },
    buyerId: { type: Schema.Types.ObjectId, ref: "User" },
    categoryName: { type: String, required: true },
    brandName: { type: String, required: true },
    productCoupon: {
      couponCode: { type: [String] },
      couponDiscount: { type: [Number] },
      expireDate: {
        type: Date,
      },
    },
    isProductCoupon: {
      type: Boolean,
      default: false,
    },
    category: { type: Schema.Types.ObjectId, ref: "Category" },
    brand: { type: Schema.Types.ObjectId, ref: "Brand" },

    productOccasionally: {
      occasionName: { type: String },
      offerPrice: { type: Number },
      expireDate: { type: Date },
    },
    isProductOccasion: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

//*####### prev function start ##########/
//productCoupon
productSchema.pre("save", function (next) {
  if (
    this.productCoupon.expireDate &&
    typeof this.productCoupon.expireDate === "string"
  ) {
    this.productCoupon.expireDate = new Date(this.productCoupon.expireDate);
  }

  next();
});

//productOccasionally
productSchema.pre("save", function (next) {
  if (
    this.productOccasionally.expireDate &&
    typeof this.productOccasionally.expireDate === "string"
  ) {
    this.productOccasionally.expireDate = new Date(
      this.productOccasionally.expireDate
    );
  }

  next();
});

//isProductOccasion
productSchema.pre("save", function (next) {
  const currentDate = new Date();
  if (
    this.productOccasionally &&
    this.productOccasionally.expireDate >= currentDate
  ) {
    this.isProductOccasion = true;
  }

  next();
});

//isProductCoupon
productSchema.pre("save", function (next) {
  const currentDate = new Date();
  if (this.productCoupon && this.productCoupon.expireDate >= currentDate) {
    this.isProductCoupon = true;
  }

  next();
});

//*####### prev function end ##########/
productSchema.plugin(mongoosePaginate);
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
