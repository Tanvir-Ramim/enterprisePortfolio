const User = require("../model/userModel");
const appError = require("http-errors");

const ifExist = async (req, res, next) => {
  try {
    const isUserExist = await User.findOne({ email: req.body.email });
    if (isUserExist) {
      return res.status(409).json({
        success: false,
        message: `${
          isUserExist.isVerified
            ? "You already have an account. Please log in."
            : "Verify You Email"
        }`,
      });
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = ifExist;
