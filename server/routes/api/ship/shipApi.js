const express = require("express");
const _ = express.Router();
const {
  addShip,
  getShip,
  updateShip,
} = require("../../../controller/shipController");

_.post("/", addShip);
_.patch("/", updateShip);
_.get("/", getShip);

module.exports = _;
