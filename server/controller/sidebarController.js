const Brand = require("../model/brandModel");
const Category = require("../model/categoryModel");
const Product = require("../model/productModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");

//cache set
const getNavbar = tryCatch(async (req, res, next) => {
  const getBrands = await Brand.find({})
    .populate({
      path: "categoryList",
      select: " categoryName totalProduct",
    })
    .select(" -_id brandName categoryList totalCategory");

  if (!getBrands || getBrands.length === 0) {
    return next(appError(404, "No Brand Exists"));
  }

  res.locals.data = getBrands; // Set data to be cached
  next();
});

const sideBarDisplayProduct = tryCatch(async (req, res, next) => {
  const { brandName, categoryName } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const min_price = parseInt(req.query.min_price);
  const max_price = parseInt(req.query.max_price);
  const orderby = req.query.orderby;

  const skip = (page - 1) * limit;

  // Query object
  let query = {};
  if (brandName === ":brandName" && categoryName === ":categoryName") {
    query = {};
  }
  if (brandName !== undefined && brandName !== ":brandName") {
    query.brandName = brandName;
    if (categoryName !== "*") {
      query.categoryName = categoryName;
    }
  }
  if (!isNaN(min_price) && !isNaN(max_price)) {
    query.price = { $gte: min_price };
  }

  // Sort options
  let sortOptions = {};
  if (orderby === "low_to_high") {
    sortOptions.price = -1;
  } else if (orderby === "high_to_low") {
    sortOptions.price = 1;
  } else if (orderby === "popularity") {
    sortOptions.saleCount = -1;
  } else if (orderby === "new_arrival") {
    query.tags = { $in: ["LatestProduct"] };
  } else if (orderby === "discount") {
    sortOptions.discount = -1;
  } else if (orderby === "Coupon") {
    query.isProductCoupon = true;
  } else if (orderby === "Occasion") {
    query.isProductOccasion = true;
  }

  const options = {
    page: page,
    limit: limit,

    sort: sortOptions,
    select:
      "productName SKU price discount stock status saleCount productImage weight tags categoryName brandName isProductCoupon isProductOccasion productCoupon productOccasionally quantity",
  };
  let displaySideBarCategor = await Product.paginate(query, options);
  let lib = {};
  (lib.totalDocs = displaySideBarCategor.totalDocs),
    (lib.limit = displaySideBarCategor.limit),
    (lib.totalPages = displaySideBarCategor.totalPages),
    (lib.page = displaySideBarCategor.page),
    (lib.pagingCounter = displaySideBarCategor.pagingCounter),
    (lib.hasPrevPage = displaySideBarCategor.hasPrevPage),
    (lib.hasNextPage = displaySideBarCategor.hasNextPage),
    (lib.prevPage = displaySideBarCategor.prevPage),
    (lib.nextPage = displaySideBarCategor.nextPage);

  console.log(displaySideBarCategor);
  // let displaySideBarCategory = await Product.find(query)
  //   .skip(skip)
  //   .limit(limit)
  //   .sort(sortOptions)
  //   .select(
  //     "productName SKU price discount stock status saleCount productImage weight tags categoryName brandName isProductCoupon isProductOccasion productCoupon productOccasionally quantity"
  //   );

  if (!displaySideBarCategor || displaySideBarCategor.totalDocs === 0) {
    return next(appError(404, `${brandName} / ${categoryName} not Found`));
  }

  //  only the first image URL
  displaySideBarCategor = displaySideBarCategor.docs.map((product) => {
    const firstImageUrl =
      product.productImage && product.productImage.length > 0
        ? product.productImage[0].url
        : "No image available";
    return {
      ...product._doc,
      productImage: firstImageUrl,
    };
  });

  let highMin;

  if (categoryName === "*") {
    highMin = await Product.aggregate([
      {
        // Stage 1: Filter by brandName (if provided) and categoryName (optional)
        $match: {
          brandName: brandName, // Filter by brandName if provided
        },
      },
      {
        // Stage 1: Project only the price field
        $project: {
          price: 1,
        },
      },
      {
        // Stage 2: Calculate minimum and maximum prices
        $group: {
          _id: null, // Group all documents into a single document
          min_price: { $min: "$price" }, // Minimum price
          max_price: { $max: "$price" }, // Maximum price
        },
      },
    ]);
  } else if (brandName === ":brandName" && categoryName === ":categoryName") {
    highMin = await Product.aggregate([
      {
        // Stage 1: Project only the price field
        $project: {
          price: 1,
        },
      },
      {
        // Stage 2: Calculate minimum and maximum prices
        $group: {
          _id: null, // Group all documents into a single document
          min_price: { $min: "$price" }, // Minimum price
          max_price: { $max: "$price" }, // Maximum price
        },
      },
    ]);
  } else {
    highMin = await Product.aggregate([
      {
        // Stage 1: Filter by brandName (if provided) and categoryName (optional)
        $match: {
          brandName: brandName, // Filter by brandName if provided
          ...(categoryName && { categoryName }), // Optional filter by categoryName
        },
      },
      {
        // Stage 1: Project only the price field
        $project: {
          price: 1,
        },
      },
      {
        // Stage 2: Calculate minimum and maximum prices
        $group: {
          _id: null, // Group all documents into a single document
          min_price: { $min: "$price" }, // Minimum price
          max_price: { $max: "$price" }, // Maximum price
        },
      },
    ]);
  }

  // displaySideBarCategory.push({ maxPrice: highMin[0].max_price });
  // displaySideBarCategory.push({ minPrice: highMin[0].min_price });

  res.locals.data = {
    displaySideBarCategor,
    maxPrice: highMin[0].max_price,
    minPrice: highMin[0].min_price,
    lib,
  };
  next();
});

module.exports = {
  getNavbar,
  sideBarDisplayProduct,
};
