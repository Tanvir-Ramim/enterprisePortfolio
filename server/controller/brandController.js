const Brand = require("../model/brandModel");
const Category = require("../model/categoryModel");
const Product = require("../model/productModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");

// add one
const addBrand = tryCatch(async (req, res, next) => {
  const { brandName } = req.body;
  const brandImage = {};
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  const path = req?.file?.path;

  if (!path) {
    return next(appError(400, "Image Data missing"));
  }
  try {
    const result = await cloudinary.uploader.upload(path, options);
    brandImage.public_id = result.public_id;
    brandImage.url = result.url;
    brandImage.secure_url = result.secure_url;
  } catch (error) {
    return next(appError(400, "Image Store Failed"));
  }

  const createBrand = new Brand({
    brandName,
    brandImage,
  });

  const saveBrand = await createBrand.save();

  if (!saveBrand) {
    return next(appError(400, "Not Save"));
  }
  appStatus(201, "Brand Created", saveBrand, res);
});

//cache set with all infromation
const getAllBrand = tryCatch(async (req, res, next) => {
  const getBrands = await Brand.find({}).populate("categoryList");

  if (!getBrands || getBrands.length === 0) {
    return next(appError(404, "No Brand Exists"));
  }

  res.locals.data = getBrands; // Set data to be cached
  next();
});
// image update
const updateBrandImage = tryCatch(async (req, res, next) => {
  const { brandName, public_id } = req.params;
  const brandImage = {};
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  const path = req?.file?.path;

  if (!path) {
    return next(appError(400, "Image Data missing"));
  }
  // Delete old image from Cloudinary
  const resultt = await cloudinary.uploader.destroy(public_id);

  if (resultt.result !== "ok") {
    return next(appError(400, `${resultt.result}`));
  }
  try {
    // Upload new image to Cloudinary
    const result = await cloudinary.uploader.upload(path, options);
    brandImage.public_id = result.public_id;
    brandImage.url = result.url;
    brandImage.secure_url = result.secure_url;
  } catch (error) {
    return next(appError(400, `${error.code} Image Store Failed`));
  }

  // Update brand document in the database with new image detail

  const updateImage = await Brand.findOneAndUpdate(
    { brandName: brandName },
    { $set: { brandImage: brandImage } },
    { new: true }
  );

  if (!updateImage) {
    // Delete new image from Cloudinary if upload was successful but database update failed
    await cloudinary.uploader.destroy(brandImage.public_id);
    return next(
      appError(400, `not save in database and new image delete from cloudinary`)
    );
  }
  return appStatus(200, "Brand image updated successfully", updateImage, res);
});

//delete
const delBrand = tryCatch(async (req, res, next) => {
  const { _id, public_id } = req.params;

  const result = await cloudinary.uploader.destroy(public_id);

  if (result.result !== "ok") {
    const delData = await Brand.findByIdAndDelete(_id);
    // Delete all categories in categoryList
    const categoryIds = delData.categoryList;
    await Category.deleteMany({ _id: { $in: categoryIds } });
    if (!delData) {
      return next(
        appError(
          400,
          `Image ${result.result} in cloudinary  but Delete from database`
        )
      );
    }
    return next(appError(400, `${result.result}`));
  }
  const delData = await Brand.findByIdAndDelete(_id);

  if (!delData) {
    return next(appError(400, " Data not Delete"));
  }

  // Delete all categories in categoryList
  const categoryIds = delData.categoryList;
  for (const _id of delData.productList) {
    await productDelete(_id, next);
  }
  await Category.deleteMany({ _id: { $in: categoryIds } });
  return appStatus(200, "success", "", res);
});

//############ optimization api #######

//cache set
const getAllBrandWithOptimize = tryCatch(async (req, res, next) => {
  const getBrands = await Brand.find({}).select(
    "brandName brandImage totalCategory totalProduct"
  );

  if (!getBrands || getBrands.length === 0) {
    return next(appError(404, "No Brand Exists"));
  }

  res.locals.data = getBrands; // Set data to be cached
  next();
});

//############ optimization api end #######
module.exports = {
  addBrand,
  getAllBrand,
  delBrand,
  updateBrandImage,
  getAllBrandWithOptimize,
};

//** product delete under category function */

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
  } catch (error) {
    console.error("Error deleting product:", error.message);
  }
};

//**######################################## */
