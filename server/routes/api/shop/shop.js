const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");

const {
  sideBarDisplayProduct,
} = require("../../../controller/sidebarController");

//** filter api from shop  */

_.get(`/:brandName/:categoryName `, ifCache, sideBarDisplayProduct, setCache); //GET /Mirpur/r4?page=1&limit=10&min_price=11160&max_price=21000&orderby=popularity/low_to_high/high_to_low/new_arrival/discount


module.exports = _;

