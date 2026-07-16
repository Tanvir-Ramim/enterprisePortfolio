const Product = require("../model/productModel");
const appError = require("http-errors");

const isUnique = async (req, res, next) => {
  try {
    const { brandName, categoryName } = req.params;
    const { productName } = req.body;
    const ifThere = await Product.findOne({
      categoryName,
      brandName,
      productName,
    });

    if (ifThere) {
      return next(appError(406, `${productName} Already Exist`));
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = isUnique;
