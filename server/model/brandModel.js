const mongoose = require("mongoose");
const { Schema } = mongoose;

const brandSchema = new Schema(
  {
    brandName: { type: String, require: true },
    brandImage: {
      type: {
        public_id: String,
        url: String,
        secure_url: String,
      },
    },
    categoryList: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    totalCategory: { type: Number, default: 0 },

    productList: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    totalProduct: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Brand", brandSchema);
