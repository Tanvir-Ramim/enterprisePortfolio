const Brand = require("../model/brandModel");
const Category = require("../model/categoryModel");
const Product = require("../model/productModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");

const addCategory = tryCatch(async (req, res, next) => {
  const { categoryName } = req.body;
  const { brandName } = req.params;

  // Find the Brand
  const brand = await Brand.findOne({ brandName });

  // if not brand exists
  if (!brand) {
    return next(appError(404, "Brand not found"));
  }
  // Create a new Category
  const newCategory = new Category({
    categoryName,
    brandName,
    brand: brand._id,
  });

  const saveCategory = await newCategory.save();
  if (!saveCategory) {
    return next(appError(400, "Not Save"));
  }
  // Update the Brand categoryList
  const addCategoryToBrand = await Brand.findByIdAndUpdate(
    { _id: brand._id },
    {
      $push: { categoryList: saveCategory._id },
      $inc: { totalCategory: 1 },
    },
    { new: true }
  );

  appStatus(201, "Brand Created", saveCategory, res);
});

const deleteCategory = tryCatch(async (req, res, next) => {
  const { _id } = req.params;
  //console.log(_id);
  // Delete the category
  const xcelCat = await Category.findOneAndDelete({ _id });
  //console.log(xcelCat);
  if (!xcelCat) {
    return next(appError(400, " Data not Delete"));
  }
  //  remove the category from its categoryList in Brand
  const categoryDeleteFormBrand = await Brand.findOneAndUpdate(
    { categoryList: { $in: [xcelCat._id] } },
    { $pull: { categoryList: xcelCat._id }, $inc: { totalCategory: -1 } },
    { new: true }
  );
  if (!categoryDeleteFormBrand) {
    return next(appError(400, "Brand not updated"));
  }
  for (const _id of xcelCat.productList) {
    await productDelete(_id, next);
  }
  return appStatus(200, "success", "", res);
});
//############ optimization api #######

// get all category name
const categoryName = tryCatch(async (req, res, next) => {
  const allName = await Category.find().select("categoryName ,_id");

  appStatus(200, `${allName.length} Catgories`, allName, res);
});

//############ optimization api end#######

module.exports = { addCategory, deleteCategory, categoryName };

//** product delete under category */

const productDelete = async (_id, next) => {
  try {
    // delete the product
    const dbDeleteProduct = await Product.findByIdAndDelete({ _id });
    if (!dbDeleteProduct) {
      return next(appError(404, `${dbDeleteProduct.productName} not Found`));
    }

    // Delete from Cloudinary
    const options = {
      use_filename: true,
      unique_filename: true,
      overwrite: true,
    };
    for (const { public_id } of dbDeleteProduct.productImage) {
      await cloudinary.uploader.destroy(public_id, options);
    }

    // Find brand and category
    const brand = await Brand.findOne({ brandName: dbDeleteProduct.brandName });
    if (!brand) {
      return next(appError(404, "Brand not found"));
    }

    // Update product count in brand

    await Brand.findByIdAndUpdate(brand._id, {
      $pull: { productList: dbDeleteProduct._id },
      $inc: { totalProduct: -1 },
    });
  } catch (error) {
    console.error("Error deleting product:", error.message);
  }
};

//**######################################## */
