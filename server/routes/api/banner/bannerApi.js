const express = require("express");
const _ = express.Router()
const cloudMulter = require("../../../utils/cloudiNulter");
const { ifCache, setCache } = require("../../../middleware/cache");

const {
  addBanner,
  deleteOneBanner,
  deleteMany,
  getBannerWithQuery,
} = require("../../../controller/bannerController");

_.post("/", cloudMulter.single("bannerImage"), addBanner);
_.get("/",ifCache, getBannerWithQuery,setCache); // title ,tags ,position
_.delete("/:_id", deleteOneBanner); // single banner
_.delete("/", deleteMany); // delete many

module.exports = _;
