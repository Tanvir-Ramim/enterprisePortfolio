const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");
const cloudMulter = require("../../../utils/cloudiNulter");
const {
  addBlog,
  getBlog,
  deleteMany,
} = require("../../../controller/blogController");

_.post(
  "/",
  cloudMulter.fields([
    {
      name: "blogImage",
      maxCount: 1,
    },
    {
      name: "authorImage",
      maxCount: 1,
    },
  ]),
  addBlog
); // adding new blog

_.get("/:categoryName", getBlog); // get by categoryName
_.delete("/blog-list", deleteMany); // delete by idList

module.exports = _;
