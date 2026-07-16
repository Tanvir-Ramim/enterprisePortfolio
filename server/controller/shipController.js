const Ship = require("../model/shipModel");
const appStatus = require("../utils/appStatus");
const tryCatch = require("../utils/tryCatch");
const appError = require("http-errors");

const addShip = tryCatch(async (req, res, next) => {
  const data = req.body.data;
  const wareHouse = JSON.parse(req.body.wareHouse);

  const newSghip = new Ship({ ...data, wareHouse });
  const saveShip = await newSghip.save();
  if (!saveShip) {
    return next(appError(400, "Fail"));
  }
  appStatus(201, "Success", saveShip, res);
});

const getShip = tryCatch(async (req, res, next) => {
  const shipo = await Ship.find();
  if (!shipo) {
    return next(appError(404, "Fail"));
  }
  appStatus(200, "Ship", shipo, res);
});

const updateShip = async (req, res, next) => {
  const id = "662f5f22cd3a58f02b736a5e";
  const ids = JSON.parse(req.body.ids);
  const data = JSON.parse(req.body.data);
  const wareHouse = JSON.parse(req.body.wareHouse);
  console.log("ids", ids.length, "data", data, "ware", wareHouse);
  try {
    let updatedShip;
    if (ids.length > 0) {
      updatedShip = await Ship.findByIdAndUpdate(
        id,
        { $pull: { wareHouse: { _id: { $in: ids } } } },
        { new: true }
      );
    } else {
      updatedShip = await Ship.findById(id);
    }

    if (!updatedShip) {
      return next(appError(404, "Ship not found"));
    }

    if (data) {
      if (data.inDhaka !== "" && data.inDhaka > 0) {
        updatedShip.inDhaka = data.inDhaka;
      }
      if (data.outDhaka !== "" && data.outDhaka > 0) {
        updatedShip.outDhaka = data.outDhaka;
      }
    }
    if (wareHouse.length > 0) {
      updatedShip.wareHouse = wareHouse;
      updatedShip = await Ship.findByIdAndUpdate(
        id,
        { $push: { wareHouse: wareHouse } },
        { new: true }
      );
    }

    // Save the updated document
    updatedShip = await updatedShip.save();

    // Send response
    appStatus(200, "Success", updatedShip, res);
  } catch (error) {
    // Handle error
    next(error);
  }
};

module.exports = { addShip, getShip, updateShip };
