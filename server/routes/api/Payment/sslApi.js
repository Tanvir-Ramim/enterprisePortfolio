const express = require("express");
const _ = express.Router();
const createSslOrder = require("../../../middleware/sslCheck");
const {
  sslOrder,
  sslSuccess,
  sslfail,
  sslCancel,
  getMySSL,
} = require("../../../controller/Payment/sslController");

_.post("/", createSslOrder, sslOrder);
_.post("/success/:tran_id", sslSuccess);
_.post("/cancel/:tran_id", sslCancel);
_.post("/fail/:tran_id", sslfail);
_.get("/:tran_id", getMySSL);

module.exports = _;
