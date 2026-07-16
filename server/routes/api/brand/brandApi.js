const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");
const cloudMulter = require("../../../utils/cloudiNulter");
const {
  addBrand,
  getAllBrand,
  delBrand,
  updateBrandImage,
  getAllBrandWithOptimize,
} = require("../../../controller/brandController");
const isUnique = require("../../../middleware/brandUniqueCheck");

_.post("/", cloudMulter.single("brandImage"), isUnique, addBrand);
_.get("/", ifCache, getAllBrand, setCache); // with all information
_.delete("/:_id/:public_id", delBrand); // brand_id , public_id
_.patch(
  "/:brandName/:public_id",
  cloudMulter.single("brandImage"),
  updateBrandImage
);

//######optimize  Special case ####
_.get("/optimize", ifCache, getAllBrandWithOptimize, setCache); // brandName,brandImage,totalProduct,totalCategory

module.exports = _;
