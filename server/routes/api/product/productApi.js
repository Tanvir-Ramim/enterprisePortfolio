const express = require("express");
const _ = express.Router();
const cloudMulter = require("../../../utils/cloudiNulter");
const isUnique = require("../../../middleware/productUniqueCheck");
const iscompare = require("../../../middleware/isCompairable");
const { ifCache, setCache } = require("../../../middleware/cache");
const {
  addProduct,
  getSingleProductDetail,
  upDateProduct,
  deleteProduct,
  deleteManyProducts,
  relatedProducts,
  compareTwoProduct,
  searchByAdmin,
  promotionProduct,
  latestProduct,
  guidedSearch,
} = require("../../../controller/producController");

_.post(
  "/:brandName/:categoryName",
  cloudMulter.array("productImage", 3),
  isUnique,
  addProduct
);
_.get(
  "/:brandName/:categoryName/:productName",

  getSingleProductDetail
);
_.patch(
  "/:brandName/:categoryName/:productName",
  cloudMulter.array("productImage", 3),

  upDateProduct
);
_.delete("/:brandName/:categoryName/:productName", deleteProduct);
_.delete("/delete-list", deleteManyProducts);
//######optimize  Special case ####
// promotion product
_.get("/guided-search", guidedSearch); //?query=
_.get("/promo", ifCache, promotionProduct, setCache); //& page=1&limit=10
_.get("/latest", ifCache, latestProduct, setCache); // &GET /Mirpur/r4?page=1&limit=10&query=LatestProduct
_.get("/:categoryName", ifCache, relatedProducts, setCache); //GET /Mirpur/r4?page=1&limit=10

_.get(
  "/:category1/:category2/:product1/:product2",
  iscompare,
  compareTwoProduct
);

// search product by admin
_.get("/admin/search", ifCache, searchByAdmin, setCache); //search ? query= productName ,SKU,status,productName, brandName,categoryName & page=1&limit=10  fields=

//######optimize  Special case end ####
module.exports = _;
