const Order = require("../../model/orderModel");
const User = require("../../model/userModel");
const tryCatch = require("../../utils/tryCatch");
const appStatus = require("../../utils/appStatus");
const appError = require("http-errors");
const axios = require("axios");

const sendFast = async (req, res) => {
  const base_url = process.env.S_URL;
  const apiKey = process.env.S_KEY;
  const secretKey = process.env.S_SECRET;
  const headers = {
    "Api-Key": apiKey,
    "Secret-Key": secretKey,
    "Content-Type": "application/json",
  };
  try {
    const { _id } = req.params;

    const { note } = req.body;

    const steadOrder = await Order.findById(_id);
    if (!steadOrder) {
      return next(appError(404, "Order Not Found"));
    }
    const inId = steadOrder._id.toString();
    const amount = steadOrder.price + steadOrder.deliveryFee;
    const orderData = {
      invoice: inId,
      recipient_name: steadOrder.name,
      recipient_phone: steadOrder.phone,
      recipient_address: `${
        (steadOrder.city, steadOrder.area, steadOrder.zone)
      }`,
      cod_amount: amount,
      note: note,
    };
    const response = await axios.post(`${base_url}/create_order`, orderData, {
      headers,
    });
    if (!response) {
      return res.status(400).json({ error: error.response.data });
    }
    await Order.findByIdAndUpdate(
      _id,
      {
        $set: { orderStatus: "Steadfast" },
      },
      { new: true }
    );

    return res.status(200).json({ message: "Success", data: response.data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { sendFast };
