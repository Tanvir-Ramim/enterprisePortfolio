const express = require("express");
const _ = express.Router();
const { ifCache, setCache } = require("../../../middleware/cache");
const cloudMulter = require("../../../utils/cloudiNulter");
const {
  placedOrder,
  getById,
  getByEmailPhon,
  getAllByQuery,
  oderUpdate,
  deleteSingle,
  deleteMany,
  hideOrder,
  trackOrder,
  getQuotation,
} = require("../../../controller/orderController");

{
  /** for adminpanel */
}
_.patch("/:_id", oderUpdate); // update order
_.patch("/hide/:oid", hideOrder); // update order
_.get("/search", ifCache, getAllByQuery, setCache); //search ? query= phone ,email,status,date & page=1&limit=10

_.delete("/order-list", deleteMany); // list order delete
_.delete("/:_id", deleteSingle); // single order delete

_.post("/", placedOrder); // new order

_.get("/:_id/:email", getById); // single admin view
_.get("/", getByEmailPhon); // customer view ?query=email/phone
_.get("/track/:_id/:email", trackOrder); // order track
_.post("/quotation", cloudMulter.single("pdfLink"), getQuotation);

module.exports = _;
