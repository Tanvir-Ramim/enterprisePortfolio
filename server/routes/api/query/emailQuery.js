const express = require("express");
const _ = express.Router();
const query = require("../../../controller/queryController");

_.post("/customer", query);
module.exports = _;
