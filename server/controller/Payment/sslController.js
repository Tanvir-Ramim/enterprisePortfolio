const Order = require("../../model/orderModel");
const User = require("../../model/userModel");
const Product = require("../../model/productModel");
const tryCatch = require("../../utils/tryCatch");
const appStatus = require("../../utils/appStatus");
const { orderConfirmation } = require("../../utils/orderMail");
const appError = require("http-errors");
const SSLCommerzPayment = require("sslcommerz-lts");
const { ObjectId } = require("mongodb");
const back_url = process.env.SERVER_URL;
const front_url = process.env.CLIENT_URL;
const API = process.env.BASE_URL;
// request
const sslOrder = async (req, res) => {
  console.log(
    process.env.STORE_ID_SSL,
    process.env.STORE_PASSWORD,
    process.env.is_live
  );
  try {
    const { _id } = req.order;
    const tran_id = new ObjectId().toString();
    const sslOrder = await Order.findById(_id);
    if (!sslOrder) {
      return next(appError(404, "Order Not created"));
    }
    // console.log("order", sslOrder);
    const amount = sslOrder.price + sslOrder.deliveryFee;
    // data set
    const dataa = {
      total_amount: Math.floor(amount),
      currency: "BDT",
      tran_id: tran_id,
      success_url: `${back_url}${API}/ssl-payment/success/${tran_id}?qunatity=${sslOrder.quantity}&total=${amount}`,
      fail_url: `${back_url}${API}/ssl-payment/fail/${tran_id}`,
      cancel_url: `${back_url}${API}/ssl-payment/cancel/${tran_id}`,
      shipping_method: "No",
      product_name: "Lunar Product",
      product_category: "Hardware",
      product_profile: "general",
      is_sent_email: "yes",
      cus_name: sslOrder.name,
      cus_email: sslOrder.email,
      cus_add1: sslOrder.city,
      cus_add2: sslOrder.address,
      cus_phone: sslOrder.phone,
      value_a: "ref001_A",
      value_b: "ref002_B",
      value_c: "ref003_C",
      value_d: "ref004_D",
      ipn_url: `${back_url}${API}/ssl-payment/notification/${tran_id}`,
    };
    // initalr
    const sslcommerz = new SSLCommerzPayment(
      process.env.STORE_ID_SSL,
      process.env.STORE_PASSWORD,
      false
    );
    // console.log("sslcommerz", sslcommerz);
    await sslcommerz.init(dataa).then(async (data) => {
      console.log("sslCommz inside", data);
      if (data?.GatewayPageURL) {
        const mx = await Order.findByIdAndUpdate(
          { _id: _id },
          { $set: { tran_id: tran_id } },
          { new: true }
        );

        res.status(200).json({ url: data?.GatewayPageURL });
      } else {
        const mx = await Order.findByIdAndDelete(_id);

        res.status(400).json({
          message: "Payment does not success,Check your info",
        });
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, messagae: error.message });
  }
};

// success
const sslSuccess = async (req, res) => {
  const { tran_id } = req.params;

  try {
    const mx = await Order.findOneAndUpdate(
      { tran_id: tran_id },
      {
        $set: {
          tran_id: "",
          paymentMethod: "SSL",
          paymentStatus: "Full-Paid",
        },
      },
      { new: true }
    );

    if (!mx) {
      return res.redirect(`${front_url}/ssl-payment/fail/${tran_id}`);
    }

    // update product and user
    for (const { id } of mx.products) {
      await Product.findByIdAndUpdate(
        id,
        {
          $inc: { saleCount: 1 },
        },
        { new: true }
      );
    }

    if (mx.userId) {
      await User.findByIdAndUpdate(
        mx.userId,
        {
          $push: { orderList: mx._id },
          $inc: { orderCount: 1 },
        },
        { new: true }
      );
    }
    // ****************** sms ****
    await orderConfirmation(mx.email, mx);
    await orderConfirmation(process.env.EMAIL, mx);
    return res.redirect(`${front_url}/ssl-payment/success/${mx._id}`);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Server Error", reason: error.message });
  }
};
// fail ssl
const sslfail = async (req, res) => {
  const tran_id = req.params.tran_id;

  await Order.findOneAndDelete({ tran_id: tran_id });

  return res.redirect(`${front_url}/ssl-payment/fail/${tran_id}`);
};

// cancel ssl
const sslCancel = async (req, res) => {
  const tran_id = req.params.tran_id;

  await Order.findOneAndDelete({ tran_id: tran_id });

  return res.redirect(`${front_url}/ssl-payment/cancel/${tran_id}`);
};
// get ssl order by tran_id
const getMySSL = async (req, res) => {
  const tran_id = req.params.tran_id;
  console.log(tran_id);
  try {
    const orderById = await Order.findOne({
      _id: tran_id,

      customerHide: false,
    });
    if (!orderById || orderById.length === 0) {
      return appStatus(200, "No orders found", [], res);
    }
    appStatus(200, "Success", orderById, res);
  } catch (error) {
    res.status(500).json({ success: false, messagae: error.message });
  }
};
module.exports = { sslOrder, sslSuccess, sslfail, sslCancel, getMySSL };
