const Product = require("../model/productModel");
const Brand = require("../model/brandModel");
const Category = require("../model/categoryModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");

const addProduct = tryCatch(async (req, res, next) => {
  //console.log("I amin");
  const { brandName, categoryName } = req.params;

  // //console.log(brandName, categoryName);
  const product = req.body;
  console.log(product);
  // //console.log(product.productName, "i am here");

  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  const productImage = [];

  // Upload product images to Cloudinary
  if (req?.files) {
    for (const file of req?.files) {
      const result = await cloudinary.uploader.upload(file?.path, options);
      productImage?.push({
        url: result?.url,
        public_id: result?.public_id,
        secure_url: result?.secure_url,
      });
    }
  }
  // Find brand and category
  const brand = await Brand.findOne({ brandName });
  if (!brand) {
    return next(appError(404, "Brand not found"));
  }

  const category = await Category.findOne({ categoryName });
  if (!category) {
    return next(appError(404, "Category not found"));
  }

  // Create new product
  const newProduct = new Product({
    ...product,
    productImage,
    brandName,
    categoryName,
    brand: brand._id,
    category: category._id,
  });
  // console.log(newProduct);
  // Save product
  try {
    const savedProduct = await newProduct.save();
    if (!savedProduct) {
      return appError(400, "JJ");
    }
    //console.log(savedProduct);
    // Update brand and category
    await Promise.all([
      Brand.findByIdAndUpdate(brand._id, {
        $push: { productList: savedProduct._id },
        $inc: { totalProduct: 1 },
      }),
      Category.findByIdAndUpdate(category._id, {
        $push: { productList: savedProduct._id },
        $inc: { totalProduct: 1 },
      }),
    ]);
  } catch (error) {
    //console.log(error.message);
  }
  const savedProduct = await newProduct.save();

  // Update brand and category
  await Promise.all([
    Brand.findByIdAndUpdate(brand._id, {
      $push: { productList: savedProduct._id },
      $inc: { totalProduct: 1 },
    }),
    Category.findByIdAndUpdate(category._id, {
      $push: { productList: savedProduct._id },
      $inc: { totalProduct: 1 },
    }),
  ]);

  // Respond with success message
  appStatus(
    201,
    `${savedProduct.productName} created successfully`,
    savedProduct,
    res
  );
});

const getSingleProductDetail = tryCatch(async (req, res, next) => {
  const { brandName, categoryName, productName } = req.params;

  const getOne = await Product.findOne({
    brandName,
    categoryName,
    productName,
  });

  if (!getOne) {
    return next(appError(404, `${productName} not Found`));
  }
  return appStatus(200, `${productName} get`, getOne, res);
});
const upDateProduct = tryCatch(async (req, res, next) => {
  const { brandName, categoryName, productName } = req.params;
  const product = req.body;
  // //console.log(product); // from frontend product object
  let productImage = [];

  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };

  // Find the product
  const imageOfProduct = await Product.findOne({
    brandName,
    categoryName,
    productName,
  });

  if (!imageOfProduct) {
    return next(appError(404, `${productName} not Found`));
  }

  // update product image
  if (req.files) {
    // Delete  from Cloudinary
    for (const { public_id } of imageOfProduct.productImage) {
      await cloudinary.uploader.destroy(public_id, options);
    }

    // Upload  to Cloudinary
    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(file.path, options);
      productImage.push({
        url: result.url,
        public_id: result.public_id,
        secure_url: result.secure_url,
      });
    }
  }
  //console.log(product);
  // Construct the update object
  const updateObject = {
    productImage:
      productImage.length > 0 ? productImage : imageOfProduct.productImage,
    ...product, // Merge
  };

  // Update the product
  const updatedProduct = await Product.findByIdAndUpdate(
    imageOfProduct._id,
    updateObject,
    { new: true }
  );

  if (!updatedProduct) {
    return next(appError(406, "Not Updated"));
  }

  return appStatus(200, `${productName} updated`, updatedProduct, res);
});

const deleteProduct = tryCatch(async (req, res, next) => {
  const { brandName, categoryName, productName } = req.params;
  // delete the product
  const dbDeleteProduct = await Product.findOneAndDelete({
    brandName,
    categoryName,
    productName,
  });
  if (!dbDeleteProduct) {
    return next(appError(404, `${productName} not Found`));
  }

  // Delete  from Cloudinary
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  for (const { public_id } of dbDeleteProduct.productImage) {
    await cloudinary.uploader.destroy(public_id, options);
  }

  // Find brand and category
  const brand = await Brand.findOne({ brandName });
  if (!brand) {
    return next(appError(404, "Brand not found"));
  }

  const category = await Category.findOne({ categoryName });
  if (!category) {
    return next(appError(404, "Category not found"));
  }
  // update product and category
  await Promise.all([
    Brand.findByIdAndUpdate(brand._id, {
      $pull: { productList: dbDeleteProduct._id },
      $inc: { totalProduct: -1 },
    }),
    Category.findByIdAndUpdate(category._id, {
      $pull: { productList: dbDeleteProduct._id },
      $inc: { totalProduct: -1 },
    }),
  ]);

  return appStatus(200, `${productName} Deleted`, " ", res);
});

const deleteManyProducts = tryCatch(async (req, res, next) => {
  const { idList } = req.body;
  //console.log(req.body);
  for (const _id of idList) {
    await productDelete(_id, next);
  }
  return appStatus(200, "success", "", res);
});
//##############promotion /campaigns product start
const promotionProduct = tryCatch(async (req, res, next) => {
  const { query } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  let searchQuery;
  if (query === "coupon") {
    searchQuery = { isProductCoupon: true };
  } else if (query === "festive") {
    searchQuery = { isProductOccasion: true };
  } else if (query === "regular") {
    searchQuery = {
      discount: { $gte: 100 },
      isProductCoupon: false,
      isProductOccasion: false,
    };
  } else {
    searchQuery = {
      $or: [
        { isProductCoupon: true },
        { isProductOccasion: true },
        { discount: { $gte: 100 } },
      ],
    };
  }

  let getPromo = await Product.find(searchQuery)
    .select(
      "productName SKU price discount stock status productImage weight tags categoryName brandName isProductCoupon isProductOccasion productOccasionally quantity  productCoupon"
    )

    .skip(skip)
    .limit(limit);

  if (!getPromo) {
    // If no products are found, return an empty array
    getPromo = [];
  }
  //console.log(getPromo);
  // Map over getPromo only if it's defined
  if (getPromo.length > 0) {
    getPromo = getPromo.map((category) => {
      const firstImageUrl =
        category.productImage && category.productImage.length > 0
          ? category.productImage[0].url
          : "No image available";
      return {
        ...category._doc,
        productImage: firstImageUrl,
      };
    });
  }

  res.locals.data = getPromo;
  next();
});

//############## promotion /campaigns product END
//############ optimization api #######
const relatedProducts = tryCatch(async (req, res, next) => {
  const { productName, categoryName } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  console.log(limit);
  console.log(page);
  let getRelated = await Product.find({
    categoryName,
  })
    .limit(limit)
    .skip(skip)
    .select(
      "productName SKU price discount stock status productImage weight tags categoryName brandName isProductCoupon isProductOccasion quantity"
    );

  if (!getRelated || getRelated.length === 0) {
    return next(appError(404, `Related Product Not Found`));
  }

  //  first image URL
  getRelated = getRelated.map((category) => {
    const firstImageUrl =
      category.productImage && category.productImage.length > 0
        ? category.productImage[0].url
        : "No image available";
    return {
      ...category._doc,
      productImage: firstImageUrl,
    };
  });

  res.locals.data = getRelated;
  next();
});

const compareTwoProduct = tryCatch(async (req, res, next) => {
  const { product1, product2 } = req.params;

  const [prod1, prod2] = await Promise.all([
    Product.findOne({ productName: product1 }),
    Product.findOne({ productName: product2 }),
  ]);

  if (!prod1 || !prod2) {
    return next(appError(404, "One or both products not found"));
  }

  const comparisonResult = [
    {
      productName: prod1.productName,
      price: prod1.price,
      stock: prod1.stock,
      SKU: prod1.SKU,
      SKU: prod1.SKU,
      discount: prod1.discount,
      features: prod1.features,
      brandName: prod1.brandName,
      categoryName: prod1.categoryName,
      productImage: prod1.productImage[0].secure_url,
      isProductCoupon: prod1.isProductCoupon,
      isProductOccasion: prod1.isProductOccasion,
      _id: prod1._id,
    },
    {
      productName: prod2.productName,
      price: prod2.price,
      stock: prod2.stock,
      SKU: prod2.SKU,
      discount: prod2.discount,
      features: prod2.features,
      brandName: prod2.brandName,
      categoryName: prod2.categoryName,
      productImage: prod2.productImage[0].secure_url,
      isProductCoupon: prod2.isProductCoupon,
      isProductOccasion: prod2.isProductOccasion,
      _id: prod2._id,
    },
  ];

  appStatus(200, `Compare Data`, comparisonResult, res);
});

const searchByAdmin = tryCatch(async (req, res, next) => {
  const { query, fields } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const regexQuery = new RegExp(query, "i");
  const math = fields.split(",").join(" ").toString();
  const searchQuery = {
    $or: [
      { productName: { $regex: regexQuery } },
      { SKU: { $regex: regexQuery } },
      { productName: { $regex: regexQuery } },
      { brandName: { $regex: regexQuery } },
      { categoryName: { $regex: regexQuery } },
    ].filter((condition) => condition),
  };
  const options = {
    page: page,
    limit: limit,
    select: fields,
  };
  let productByquery = await Product.paginate(searchQuery, options);

  console.log(productByquery);
  const paginate = {
    totalDocs: productByquery.totalDocs,
    limit: productByquery.limit,
    totalPages: productByquery.totalPages,
    page: productByquery.page,
    pagingCounter: productByquery.pagingCounter,
    hasPrevPage: productByquery.hasPrevPage,
    hasNextPage: productByquery.hasNextPage,
    prevPage: productByquery.prevPage,
    nextPage: productByquery.nextPage,
  };
  if (!productByquery || productByquery.length === 0) {
    return next(appError(404, "Not Found"));
  }
  productByquery = productByquery.docs.map((category) => {
    const firstImageUrl =
      category.productImage && category.productImage.length > 0
        ? category.productImage[0].url
        : "No image available";
    return {
      ...category._doc,
      productImage: firstImageUrl,
      link: {
        view: `/product-details/${category.brandName}/${category.categoryName}/${category.productName}`,
      },
    };
  });

  res.locals.data = { productByquery, paginate };
  next();
});
//?guided-search###################
const guidedSearch = tryCatch(async (req, res, next) => {
  const { query } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const regex = new RegExp(query, "i");
  const options = {
    page: page,
    limit: limit,
    select: "-_id brandName categoryName productName price",
  };
  let searchQuery;
  if (!parseInt(query)) {
    searchQuery = {
      $or: [{ productName: regex }, { categoryName: regex }].filter(
        (condition) => condition
      ),
    };
  } else {
    searchQuery = {
      price: {
        $gte: parseInt(query),
        $lte: parseInt(query) + parseInt(query) * 0.4,
      },
    };
  }

  const products = await Product.paginate(searchQuery, options);
  const paginate = {
    totalDocs: products.totalDocs,
    limit: products.limit,
    totalPages: products.totalPages,
    page: products.page,
    pagingCounter: products.pagingCounter,
    hasPrevPage: products.hasPrevPage,
    hasNextPage: products.hasNextPage,
    prevPage: products.prevPage,
    nextPage: products.nextPage,
  };

  const suggestions = products.docs.map((product, index) => {
    if (parseInt(query)) {
      return {
        productName: product.productName,
        categoryName: product.categoryName,
        brandName: product.brandName,
        price: product.price,
        link: {
          shop: `/shop/${product.brandName}/${product.categoryName}`,
          view: `/product-details/${product.brandName}/${product.categoryName}/${product.productName}`,
        },
        rank: index,
      };
    } else {
      return {
        productName: product.productName,
        categoryName: product.categoryName,
        brandName: product.brandName,

        link: {
          shop: `/shop/${product.brandName}/${product.categoryName}`,
          view: `/product-details/${product.brandName}/${product.categoryName}/${product.productName}`,
        },
        rank: index,
      };
    }
  });

  appStatus(200, "Done", { suggestions, paginate }, res);
});

//?latest product ###############
const latestProduct = tryCatch(async (req, res, next) => {
  const { query } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  console.log(query);
  let latPro = await Product.find({
    tags: { $in: [
      
    ] },
  })
    .limit(limit)
    .skip(skip)
    .select(
      "productName SKU price discount stock status productImage weight tags categoryName brandName isProductCoupon isProductOccasion quantity"
    );

  if (!latPro || latPro.length === 0) {
    return next(appError(404, `Latest Product Not Found`));
  }

  //  first image URL
  latPro = latPro.map((category) => {
    const firstImageUrl =
      category.productImage && category.productImage.length > 0
        ? category.productImage[0].url
        : "No image available";
    return {
      ...category._doc,
      productImage: firstImageUrl,
    };
  });

  res.locals.data = latPro;
  next();
});
//############ optimization api end#######
module.exports = {
  addProduct,
  getSingleProductDetail,
  upDateProduct,
  deleteProduct,
  deleteManyProducts,
  relatedProducts,
  compareTwoProduct,
  searchByAdmin,
  promotionProduct,
  latestProduct,
  guidedSearch,
};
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

    const category = await Category.findOne({
      categoryName: dbDeleteProduct.categoryName,
    });
    if (!category) {
      return next(appError(404, "Category not found"));
    }
    // update product and category
    await Promise.all([
      Brand.findByIdAndUpdate(brand._id, {
        $pull: { productList: dbDeleteProduct._id },
        $inc: { totalProduct: -1 },
      }),
      Category.findByIdAndUpdate(category._id, {
        $pull: { productList: dbDeleteProduct._id },
        $inc: { totalProduct: -1 },
      }),
    ]);
  } catch (error) {
    console.error("Error deleting product:", error.message);
  }
};

//**######################################## */
