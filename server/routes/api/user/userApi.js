const express = require("express");
const passport = require("passport");
const _ = express.Router();
const isExist = require("../../../middleware/isUserExist");
const cloudMulter = require("../../../utils/cloudiNulter");
const { ifCache, setCache } = require("../../../middleware/cache");
const {
  updateProfile,
  singleUser,
  allUser,
  deleteUser,
  deleteMAnyUser,
  roleUpdate,
} = require("../../../controller/authController");

_.get("/:_id", singleUser);
_.get("/", ifCache, allUser, setCache); //l?query=name ,email ,location
_.post("/update/:_id", cloudMulter.single("image"), updateProfile); // update
_.delete("/:_id", deleteUser); // single user
_.delete("/", deleteMAnyUser); // many user
_.patch("/:_id/:role", roleUpdate);// role change by admin

module.exports = _;
