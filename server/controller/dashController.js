const Order = require("../model/orderModel");
const User = require("../model/userModel");
const Product = require("../model/productModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");

const infoDash = tryCatch(async (req, res, next) => {
  // Create promises for each countDocuments query
  const productPromise = Product.countDocuments({});
  const orderPromise = Order.countDocuments({});
  const userActivePromise = User.countDocuments({ role: "activeUser" });
  const userGuestPromise = User.countDocuments({ role: "guest" });

  // Execute all promises concurrently
  const [product, order, user_act, user_guest] = await Promise.all([
    productPromise,
    orderPromise,
    userActivePromise,
    userGuestPromise,
  ]);

  // Respond with the counts
  res.status(200).json({
    product: product,
    order: order,
    active: user_act,
    guest: user_guest,
  });
});

const getMonthlySales = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year, 10);

    if (!year) {
      return res.status(400).json({
        error: "Year query parameter is required and should be a number",
      });
    }

    const monthlySales = await Order.aggregate([
      {
        // Project the year, month, and paidPrice from createdAt
        $project: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
          paidPrice: 1,
        },
      },
      {
        // Match documents by the provided year
        $match: {
          year: year,
        },
      },
      {
        // Group by year and month, summing the paidPrice
        $group: {
          _id: { year: "$year", month: "$month" },
          totalPaidPrice: { $sum: "$paidPrice" },
        },
      },
      {
        // Sort by year and month
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
      {
        // Project the results to the desired format
        $project: {
          _id: 0,
          year: "$_id.year",
          month: {
            $switch: {
              branches: [
                { case: { $eq: ["$_id.month", 1] }, then: "January" },
                { case: { $eq: ["$_id.month", 2] }, then: "February" },
                { case: { $eq: ["$_id.month", 3] }, then: "March" },
                { case: { $eq: ["$_id.month", 4] }, then: "April" },
                { case: { $eq: ["$_id.month", 5] }, then: "May" },
                { case: { $eq: ["$_id.month", 6] }, then: "June" },
                { case: { $eq: ["$_id.month", 7] }, then: "July" },
                { case: { $eq: ["$_id.month", 8] }, then: "August" },
                { case: { $eq: ["$_id.month", 9] }, then: "September" },
                { case: { $eq: ["$_id.month", 10] }, then: "October" },
                { case: { $eq: ["$_id.month", 11] }, then: "November" },
                { case: { $eq: ["$_id.month", 12] }, then: "December" },
              ],
              default: "Unknown",
            },
          },
          sale: "$totalPaidPrice",
        },
      },
    ]);

    res.status(200).json(monthlySales);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  infoDash,
  getMonthlySales,
};
