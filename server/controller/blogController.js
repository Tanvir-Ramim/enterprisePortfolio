const Blog = require("../model/blogModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");

//add Blog
const addBlog = tryCatch(async (req, res, next) => {
  const data = req.body;

  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };
  const blogImage = [];
  const writerImage = [];

  if (req.files["blogImage"]) {
    for (const file of req.files["blogImage"]) {
      const result = await cloudinary.uploader.upload(file?.path, options);
      blogImage?.push({
        url: result?.url,
        public_id: result?.public_id,
        secure_url: result?.secure_url,
      });
    }
  }
  if (req.files["authorImage"]) {
    for (const file of req.files["authorImage"]) {
      const result = await cloudinary.uploader.upload(file?.path, options);
      writerImage?.push({
        url: result?.url,
        public_id: result?.public_id,
        secure_url: result?.secure_url,
      });
    }
  }

  const newBlog = new Blog({
    ...data,
    blogImage: blogImage[0],
    authorImage: writerImage[0],
  });

  const saveBlog = await newBlog.save();

  if (!saveBlog) {
    return next(appError(400, "Something wrong"));
  }

  appStatus(201, `${saveBlog.title} Created`, saveBlog, res);
});

// get by Category Blog
const getBlog = tryCatch(async (req, res, next) => {
  const { categoryName } = req.params;

  const blog = await Blog.find({ categoryName });

  if (!blog) {
    return next(appError(400, `No Blog available for ${categoryName}`));
  }

  appStatus(200, `${blog.length} blogs for ${categoryName} `, blog, res);
});

// delete blog
const deleteMany = tryCatch(async (req, res, next) => {
  const { idList } = req.body;
  //console.log(idList);

  const result = await Blog.deleteMany({ _id: { $in: idList } });
  appStatus(200, `${result.deletedCount} Blog Deleted`, "", res);
});

module.exports = { addBlog, getBlog, deleteMany };
