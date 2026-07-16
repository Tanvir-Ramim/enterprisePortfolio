const express = require("express");
const _ = express.Router();

const { sendFast } = require("../../../controller/Courier/steacFaxt");

_.post("/:_id", sendFast); // order _id and note: information as req.body
module.exports = _;
