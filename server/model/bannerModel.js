const mongoose = require("mongoose");
const { Schema } = mongoose;
const validator = require("validator");
//*####### validation start##########/
// tag
const tagsLengthValidator = function (value) {
  return value.length < 4;
};
const bannerSchema = new Schema(
  {
    title: String,
    position: String,
    tags: {
      type: [String],
      default: [],
      validate: [tagsLengthValidator, "Tags array length must be less than 4"],
    },
    bannerImage: {
      type: [
        {
          public_id: String,
          url: String,
          secure_url: String,
        },
      ],
      required: [true, "Please provide at least one image"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Banner", bannerSchema);
