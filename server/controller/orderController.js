const Order = require("../model/orderModel");
const User = require("../model/userModel");
const Product = require("../model/productModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");
const { orderConfirmation } = require("../utils/orderMail");
const quotation = require("../utils/quotation");
// new order
const placedOrder = tryCatch(async (req, res, next) => {
  const orderData = req.body;
  console.log(orderData);
  const priceInfo = JSON.parse(orderData.priceInfo);
  const products = JSON.parse(orderData.products);
  const formData = orderData.formData;

  const area = JSON.parse(formData.area);
  const city = JSON.parse(formData.city);
  const disc = JSON.parse(formData.disc);
  console.log({ priceInfo });
  let totalPrice = priceInfo.offerPrice;
  let totalQuantity = priceInfo.quantity;
  let totalDiscount = priceInfo.discount;
  let deliveryFee = priceInfo.shippingCost;

  const data = {
    priceInfo: priceInfo,
    products: products,
    userId: req.body.userId,
    phone: formData.phone,
    name: formData.name,
    email: formData.email,
    area: area.area_name,
    city: disc.city_name,
    address: formData.address,
    city_id: disc.city_id,
    zone_id: city.zone_id,
    area_id: area.area_id,
    note: formData.note,
  };
  let productOrder;

  try {
    if (orderData.userId !== "") {
      const user = await User.findById(orderData.userId);
      if (!user) {
        return next(appError(404, "User not found"));
      }

      productOrder = {
        ...data,
        price: totalPrice,
        quantity: totalQuantity,
        discount: totalDiscount,
        deliveryFee: deliveryFee,
        activeUser: {
          userId: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
      };
      console.log({ productOrder });
    } else {
      productOrder = {
        ...data,
        price: totalPrice,
        quantity: totalQuantity,
        discount: totalDiscount,
        deliveryFee: deliveryFee,
      };
    }

    const newOrder = new Order(productOrder);
    const saveNewOrder = await newOrder.save();

    if (!saveNewOrder) {
      return next(appError(400, "Order was not placed"));
    }

    // Assuming orderConfirmation is an asynchronous function
    await orderConfirmation(saveNewOrder.email, saveNewOrder);
    await orderConfirmation(process.env.EMAIL, saveNewOrder);

    return appStatus(201, "Order Placed", saveNewOrder, res);
  } catch (error) {
    if (error.response) {
      return res.status(400).json({ error: error.response.data });
    } else {
      return res
        .status(500)
        .json({ error: "Internal Server Error", message: error.message });
    }
  }
});

// get by _id
const getById = tryCatch(async (req, res, next) => {
  const _id = req.params._id;
  const email = req.params.email;
  console.log(_id);
  console.log(email);

  let orderById;

  orderById = await Order.find({
    _id: _id,

    customerHide: false,
  });

  if (orderById.length === 0) {
    orderById = await Order.find({ email: email, customerHide: false });
  }
  if (!orderById || orderById.length === 0) {
    return appStatus(200, "No orders found", [], res);
  }

  // Return the order(s) found
  appStatus(200, "Success", orderById, res);
});

// get by user email/ phone
const getByEmailPhon = tryCatch(async (req, res, next) => {
  const { query } = req.query;
  const regexQuery = new RegExp(query, "i");
  const orderByquery = await Order.find({
    $or: [
      { phone: { $regex: regexQuery } },
      { email: { $regex: regexQuery } },
      { name: { $regex: regexQuery } },
    ].filter((condition) => condition),
  });
  if (!orderByquery || orderByquery.length === 0) {
    return next(appError(404, "Not Found"));
  }
  appStatus(
    200,
    "Success",
    orderByquery.length > 1 ? orderByquery.pop() : orderByquery[0],
    res
  );
});

//get search all by adminpanel
const getAllByQuery = tryCatch(async (req, res, next) => {
  const { query } = req.query;

  const date = req.query.date;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const regexQuery = new RegExp(query, "i");
  //console.log(date);
  let searchQuery;
  if (date !== "") {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);
    searchQuery = {
      createdAt: { $gte: startDate, $lte: endDate },
    };
  } else {
    const currentDate = new Date();
    const startOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    );
    const endOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    );
    searchQuery = {
      $or: [
        { phone: { $regex: regexQuery } },
        { email: { $regex: regexQuery } },
        { name: { $regex: regexQuery } },
        { orderStatus: { $regex: regexQuery } },
        { paymentStatus: { $regex: regexQuery } },
        { paymentMethod: { $regex: regexQuery } },
      ].filter((condition) => condition),
    };
    if (query === "") {
      searchQuery.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
    }
  }

  if (query === "last_two") {
    const currentDate = new Date();
    const lastTwoDays = new Date();
    lastTwoDays.setDate(lastTwoDays.getDate() - 28);

    searchQuery = {
      createdAt: {
        $gte: lastTwoDays,
        $lte: currentDate,
      },
    };
  }
  const options = {
    page: page,
    limit: limit,
  };
  const orderByquery = await Order.paginate(searchQuery, options);

  if (!orderByquery || orderByquery.length === 0) {
    return next(appError(404, "Not Found"));
  }
  res.locals.data = orderByquery;
  next();
});

// update order

const oderUpdate = tryCatch(async (req, res, next) => {
  const _id = req.params._id;
  const updateData = req.body;
  //console.log(_id, updateData);
  const checkOrder = await Order.findById(_id);
  if (!checkOrder) {
    return next(appError(404, "Order not found"));
  }

  const updatedOrder = await Order.findByIdAndUpdate(_id, updateData, {
    new: true,
  });

  if (!updatedOrder) {
    return next(appError(404, "Order not found"));
  }

  if (
    checkOrder &&
    !["Delivered", "Pathao", "Steadfast"].includes(
      checkOrder.orderStatus.trim()
    ) &&
    ["Delivered", "Pathao", "Steadfast"].includes(
      updatedOrder.orderStatus.trim()
    )
  ) {
    //console.log("hello");
    for (const { id } of updatedOrder.products) {
      await Product.findByIdAndUpdate(
        id,
        {
          $inc: { saleCount: 1 },
        },
        { new: true }
      );
    }

    if (updatedOrder.userId) {
      await User.findByIdAndUpdate(
        updatedOrder.userId,
        {
          $push: { orderList: updatedOrder._id },
          $inc: { orderCount: 1 },
        },
        { new: true }
      );
    }
  }

  appStatus(200, "success", updatedOrder, res);
});

// delete single
const deleteSingle = tryCatch(async (req, res, next) => {
  const _id = req.params._id;
  const delOrdr = await Order.findByIdAndDelete(_id);
  if (!delOrdr) {
    return next(appError(404, "Not Found"));
  }
  appStatus(200, "Deleted", "", res);
});
// delete many
const deleteMany = tryCatch(async (req, res, next) => {
  const { idList } = req.body;

  const result = await Order.deleteMany({ _id: { $in: idList } });
  appStatus(200, `${result.deletedCount} Orders Deleted`, "", res);
});
// hide by customer
const hideOrder = tryCatch(async (req, res, next) => {
  const { oid } = req.params;

  const hideNow = await Order.findByIdAndUpdate(
    oid,
    {
      $set: { customerHide: true },
    },
    { new: true }
  );
  if (!hideNow) {
    return next(appError(404, "Order not found"));
  }
  appStatus(200, "Delete", "", res);
});
// track order
const trackOrder = tryCatch(async (req, res, next) => {
  const { _id, email } = req.params;
  const userId = _id;
  console.log(_id, email);
  let latestOrder;

  latestOrder = await Order.findOne({ userId, customerHide: false }).sort({
    createdAt: -1,
  });
  console.log(latestOrder);

  if (!latestOrder || latestOrder.length === 0) {
    latestOrder = await Order.findOne({ email, customerHide: false }).sort({
      createdAt: -1,
    });
  }
  if (!latestOrder) {
    return next(appError(404, "Order not found"));
  }
  appStatus(200, "Success", latestOrder, res);
});
// quotation

const getQuotation = tryCatch(async (req, res, next) => {
  const data = req.body;
  // console.log(data.name);
  const pdfLink = {};
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };

  const path = req?.file?.path;
  if (!path) {
    return next(appError(403, "No PDF Found"));
  }
  try {
    const result = await cloudinary.uploader.upload(path, options);
    pdfLink.public_id = result.public_id;
    pdfLink.url = result.url;
    pdfLink.secure_url = result.secure_url;
  } catch (error) {
    return next(appError(400, "PDF Store Failed"));
  }

  const newQuotation = {
    ...data,
    pdfLink: pdfLink.secure_url,
  };

  if (!pdfLink.secure_url) {
    return next(appError(400, "Not Send"));
  }
  await quotation(req, res, pdfLink.secure_url);
});
module.exports = {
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
};
