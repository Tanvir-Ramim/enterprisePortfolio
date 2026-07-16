const express = require("express");
const {
  infoDash,
  getMonthlySales,
} = require("../../../controller/dashController");
const _ = express.Router();

_.get("/", infoDash);
_.get("/sale", getMonthlySales);
module.exports = _;
