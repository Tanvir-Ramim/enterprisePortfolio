const mongoose = require("mongoose");
const validator = require("validator");
const mongoosePaginate = require("mongoose-paginate-v2");
const { Schema } = mongoose;

const orderSchema = new Schema(
  {
    userId: String,
    customerHide: {
      type: Boolean,
      default: false,
    },
    activeUser: {
      userId: { type: Schema.Types.ObjectId, ref: "User" },
      name: String,
      email: {
        type: String,
        // validate: [validator.isEmail, "Please provide a valid Email"],
      },
      phone: {
        type: String,
      },
    },
    products: [
      {
        id: { type: Schema.Types.ObjectId, ref: "Product" },
        name: String,
        SKU: String,
        quantity: Number,
        image: String,
        price: Number,
        discount: Number,
      },
    ],
    priceInfo: {
      actulPrice: { type: Number, default: 0 },
      offerPrice: { type: Number, default: 0 },
      discount: { type: Number, default: 0 },
      quantity: { type: Number, default: 0 },
      perKg: { type: Number, default: 0 },
      totalweight: { type: Number, default: 0 },
      shippingCost: { type: Number, default: 0 },
      totalCost: { type: Number, default: 0 },
      shippingType: { type: String, default: "" },
      coupon: {
        totalCoupon: { type: Number, default: 0 },
        couponDiscount: { type: Number, default: 0 },
        list: { type: Array, default: [] },
      },
      festive: {
        festiveProduct: { type: Number, default: 0 },
        festiveDiscount: { type: Number, default: 0 },
        list: { type: Array, default: [] },
      },
    },
    quantity: {
      type: Number,
      required: [true, "please provide quantity"],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price for this product."],
    },
    discount: { type: Number, default: 0 },
    paidPrice: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },

    paymentStatus: {
      type: String,
      enum: ["DUE", "Full-Paid", "Partial-Paid"],
      default: "DUE",
    },
    paymentMethod: {
      type: String,
      enum: ["Cash-On-Delivery", "SSL", "Mobile-Banking", "Bank-Transfer"],
      default: "Cash-On-Delivery",
    },
    orderStatus: {
      type: String,
      enum: [
        "Order-Placed",
        "Processing",
        "Shipped",
        "Delivered",
        "Canceled",
        "Pathao",
        "Steadfast",
      ],
      default: "Order-Placed",
    },
    cancelationReason: String,
    tran_id: String,
    phone: String,
    name: String,
    email: {
      type: String,
      // validate: [validator.isEmail, "Please provide a valid Email"],
    },
    area: {
      type: String,
    },
    city: {
      type: String,
    },
    address: {
      type: String,
    },
    city_id: {
      type: Number,
    },
    zone_id: {
      type: Number,
    },
    area_id: {
      type: Number,
    },
    note: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.plugin(mongoosePaginate);
module.exports = mongoose.model("Order", orderSchema);
