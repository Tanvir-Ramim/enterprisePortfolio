const mongoose = require("mongoose");
const { Schema } = mongoose;

const blogSchema = new Schema(
  {
    title: { type: String, require: true },
    categoryName: { type: String, require: true },
    content: { type: [String] },
    tags: { type: [String] },
    blogImage: {
      type: {
        public_id: String,
        url: String,
        secure_url: String,
      },
    },
    authorImage: {
      type: {
        public_id: String,
        url: String,
        secure_url: String,
      },
    },
    author: { type: String },
    authorDesignation: { type: String },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);
