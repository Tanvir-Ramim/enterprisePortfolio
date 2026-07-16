const mongoose = require("mongoose");
const { Schema } = mongoose;

const categorySchema = new Schema(
  {
    categoryName: { type: String, require: true },
    brand: { type: Schema.Types.ObjectId, ref: "Brand" },
    brandName: { type: String, require: true },
    productList: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    totalProduct: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);
// productLength
categorySchema.pre("save", function (next) {
  this.totalProduct = this.productList.length;
  next();
});
module.exports = mongoose.model("Category", categorySchema);
