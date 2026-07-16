const Order = require("../../model/orderModel");
const User = require("../../model/userModel");
const tryCatch = require("../../utils/tryCatch");
const appStatus = require("../../utils/appStatus");
const appError = require("http-errors");
const axios = require("axios");
//zone
const pathaoZone = async (req, res) => {
  try {
    // get token
    const { city_id } = req.params;
    const response = await axios.post(
      `${process.env.P_URL}/aladdin/api/v1/issue-token`,
      {
        client_id: process.env.P_CLIENT_ID,
        client_secret: process.env.P_SECRET,
        username: process.env.P_EMAIL,
        password: process.env.P_PASS,
        grant_type: process.env.P_GRANT,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    // get zone
    if (!response.data.access_token) {
      return res.status(400).json({ message: "Access token not received" });
    }
    const reqZone = await axios.get(
      `${process.env.P_URL}/aladdin/api/v1/cities/${city_id}/zone-list`,
      {
        headers: {
          Authorization: `Bearer ${response.data.access_token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return res.send(reqZone.data.data);
  } catch (error) {
    console.error("Error:", error);

    if (error.response) {
      //console.log("hello world : 4");
      return res.status(400).json({ error: error.response.data });
    } else {
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
};
// area
const pathaoArea = async (req, res) => {
  try {
    // get token
    const { zone_id } = req.params;
    const response = await axios.post(
      `${process.env.P_URL}/aladdin/api/v1/issue-token`,
      {
        client_id: process.env.P_CLIENT_ID,
        client_secret: process.env.P_SECRET,
        username: process.env.P_EMAIL,
        password: process.env.P_PASS,
        grant_type: process.env.P_GRANT,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.data.access_token) {
      return res.status(400).json({ message: "Access token not received" });
    }
    // get area
    const reqArea = await axios.get(
      `${process.env.P_URL}/aladdin/api/v1/zones/${zone_id}/area-list`,
      {
        headers: {
          Authorization: `Bearer ${response.data.access_token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return res.send(reqArea.data.data);
  } catch (error) {
    console.error("Error:", error);

    if (error.response) {
      //console.log("hello world : 4");
      return res.status(400).json({ error: error.response.data });
    } else {
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
};
// final send pathao

const pathaoSend = async (req, res) => {
  try {
    // get token
    const { _id } = req.params;

    const pathaoOrder = await Order.findById(_id);
    if (!pathaoOrder) {
      return next(appError(404, "Order Not Found"));
    }
    const response = await axios.post(
      `${process.env.P_URL}/aladdin/api/v1/issue-token`,
      {
        client_id: process.env.P_CLIENT_ID,
        client_secret: process.env.P_SECRET,
        username: process.env.P_EMAIL,
        password: process.env.P_PASS,
        grant_type: process.env.P_GRANT,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.data.access_token) {
      return res.status(400).json({ message: "Access token not received" });
    }
    // order Process
    const moId = pathaoOrder._id.toString();
    const collection = pathaoOrder.price + pathaoOrder.deliveryFee;
    const orderDetails = {
      store_id: process.env.STORE_ID,
      merchant_order_id: moId,
      sender_name: "Wee Enterprise",
      sender_phone: process.env.P_PHONE,
      recipient_name: pathaoOrder.name,
      recipient_phone: pathaoOrder.phone,
      recipient_address: pathaoOrder.address,
      recipient_city: pathaoOrder.city_id,
      recipient_zone: pathaoOrder.zone_id,
      recipient_area: pathaoOrder.area_id,
      delivery_type: 48,
      item_type: 2,
      special_instruction: "New Product ",
      item_quantity: pathaoOrder.quantity,
      item_weight: 1, //item_weight
      amount_to_collect: collection,
      item_description: " New Product",
    };
    const responseOrder = await axios.post(
      `${process.env.P_URL}/aladdin/api/v1/orders`,
      orderDetails,
      {
        headers: {
          Authorization: `Bearer ${response.data.access_token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    await Order.findByIdAndUpdate(
      _id,
      {
        $set: { orderStatus: "Pathao" },
      },
      { new: true }
    );
    return res.status(200).json({
      success: true,
      message: "product added ",
      data: responseOrder.data,
    });
  } catch (error) {
    if (error.response) {
      return res.status(400).json({ error: error.response.data });
    } else {
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
};
module.exports = { pathaoZone, pathaoArea, pathaoSend };
