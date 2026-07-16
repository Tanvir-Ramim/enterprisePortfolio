const mongoose = require("mongoose");
const { Schema } = mongoose;

const shipSchema = new Schema(
  {
    inDhaka: {
      type: Number,
      default: 0,
    },
    outDhaka: {
      type: Number,
      default: 0,
    },
    wareHouse: [
      {
        location: { type: String, default: "" },
        pickingPrice: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shipping", shipSchema);
