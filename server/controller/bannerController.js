const Banner = require("../model/bannerModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");


const addBanner = tryCatch(async (req, res, next) => {
  const data = req.body;
  const bannerImage = {};
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };

  const path = req?.file?.path;
  if (!path) {
    return next(appError(403, "No Image Found"));
  }
  try {
    const result = await cloudinary.uploader.upload(path, options);
    bannerImage.public_id = result.public_id;
    bannerImage.url = result.url;
    bannerImage.secure_url = result.secure_url;
  } catch (error) {
    return next(appError(400, "Image Store Failed"));
  }

  const createBanner = new Banner({
    ...data,
    bannerImage,
  });

  const saveBanner = await createBanner.save();

  if (!saveBanner) {
    return next(appError(400, "Not Save"));
  }
  appStatus(201, "Brand Created", saveBanner, res);
});

// single delete

const deleteOneBanner = tryCatch(async (req, res, next) => {
  const _id = req.params._id;
  const deletedBanner = await Banner.findByIdAndDelete(_id);
  if (!deletedBanner) {
    return next(appError(403, "banner does not axists"));
  }
  // Delete  from Cloudinary
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  for (const { public_id } of deletedBanner.bannerImage) {
    await cloudinary.uploader.destroy(public_id, options);
  }
  appStatus(200, "Banner deleted", "", res);
});

// delete many
const deleteMany = tryCatch(async (req, res, next) => {
  const ids = req.body.ids;
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  let arr = [];
  for (const _id of ids) {
    const executeBanner = await Banner.findByIdAndDelete(_id);
    if (!executeBanner) {
      return next(appError(404, "User Not Exist"));
    }

    for (const { public_id } of executeBanner.bannerImage) {
      await cloudinary.uploader.destroy(public_id, options);
    }
    arr.push(executeBanner.position, executeBanner.title);
  }

  return appStatus(200, `${toString(arr)} Deleted`, "", res);
});

// get banner
const getBannerWithQuery = tryCatch(async (req, res, next) => {
  const query = req.query.query;
  let getAll;

  if (query) {
    const regexQuery = new RegExp(query, "i");
    getAll = await Banner.find({
      $or: [
        { title: { $regex: regexQuery } },
        { position: { $regex: regexQuery } },
        { tags: { $elemMatch: { $regex: regexQuery } } },
      ].filter((condition) => condition),
    });
  } else {
    getAll = await Banner.find();
  }

  if (getAll.length === 0) {
    return next(appError(400, "No Banner"));
  }

  res.locals.data = getAll;
  next();
});

module.exports = { addBanner, deleteOneBanner, deleteMany, getBannerWithQuery };
