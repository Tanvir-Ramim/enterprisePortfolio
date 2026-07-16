const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");
const isUnique = require("../../../middleware/categoryUniqueCheck");
const {
  addCategory,
  deleteCategory,
  categoryName,
} = require("../../../controller/categoryController");

_.post("/:brandName", isUnique, addCategory);
_.delete("/:_id", deleteCategory);
_.get("/", categoryName); // only all category-name List

//######optimize  Special case ####

//######optimize  Special case end ####
module.exports = _;
