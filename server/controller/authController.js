const User = require("../model/userModel");
const tryCatch = require("../utils/tryCatch");
const appStatus = require("../utils/appStatus");
const appError = require("http-errors");
const cloudinary = require("../config/cloudinary");
const { generateToken, isTokenExpired } = require("../utils/token");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const passport = require("passport");
const { ObjectId } = require("mongodb");
// signUp
const signUp = tryCatch(async (req, res, next) => {
  try {
    const user = req.body;
    //console.log(user);

    const newUser = new User(user);

    const saveUser = await newUser.save();
    console.log(saveUser);
    req.user = saveUser;
    if (!saveUser) {
      return next(appError(400, "Try Again"));
    }
    return next();
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: error.message });
  }
});

//login

const login = tryCatch(async (req, res, next) => {
  const { email, password } = req.body;
  console.log(email, password);
  if (!email || !password) {
    return res.status(401).json({
      success: false,
      message: "Please provide your credentials",
    });
  }

  const user = await User.findOne({ email: email });

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "No user found. Please create an account",
    });
  }
  const isPasswordValid = await user.comparePassword(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  if (!user.isVerified) {
    req.user = user;
    return next();
  }

  const getToken = generateToken(user);

  const jwtCookieOptions = {
    httpOnly: true, // Make the cookie accessible only through HTTP
    secure: true, // Set to 'true' in a production environment with HTTPS
    // sameSite: 'strict', // Set a reasonable same-site policy
    maxAge: 1 * 24 * 60 * 60 * 1000, // Expiration time in milliseconds (1 week)
    domain: process.env.CLIENT_URL,
  };

  const jwtCookie = cookie.serialize(
    "loginSession",
    getToken,
    jwtCookieOptions
  );

  res.setHeader("loginSession", jwtCookie);
  if (process.env.NODE_ENV === "production") {
    res.cookie("loginSession", getToken, {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      domain: process.env.CLIENT_URL,
      path: "/",
    });
  } else {
    res.cookie("loginSession", getToken, { httpOnly: true });
  }

  return appStatus(201, `${user.name}`, { user, getToken }, res);
});

//verifyEmail
const verifyUser = tryCatch(async (req, res, next) => {
  const verifyContent = `
    <html>
      <head>
        <title>Verify email</title>
      </head>
      <body>
        <h1 style="text-align:center;color:white; margin:3rem auto 0 auto;background-color:green;width:300px;padding:50px;">Email verified</h1>
		<div className="" style="text-align:center">
		<a href="${process.env.CLIENT_URL}" target="_blank" style="text-align:center;color:white; margin:3rem auto 0 auto;background-color:red;padding:20px;text-decoration:none;font-size:20px;font-weight:bold">Go to login page</a>
		</div>

        
      </body>
    </html>
  `;
  const userId = req.params.verificationToken;
  const verifyUser = await User.updateOne(
    { _id: userId },
    { isVerified: true, role: "activeUser" },
    { new: true }
  );

  //   return appStatus(200, `Verified`, verifyContent, res);
  res.send(verifyContent);
});

// password reset api
const resetPasswordRequest = tryCatch(async (req, res, next) => {
  const { email, phone } = req.body;
  console.log(email, phone);
  const ifExist = await User.findOne({ email, phone });
  if (!ifExist) {
    return next(
      appError(
        401,
        "You email does not have an account please create an account"
      )
    );
  }

  const setToken = generateToken(ifExist, "10m");

  const updateUserToken = await User.findOneAndUpdate(
    { email, phone },
    { passwordResetToken: setToken },
    { new: true }
  );
  req.resetToken = updateUserToken.passwordResetToken;
  next();
});

const setNewPassword = tryCatch(async (req, res, next) => {
  const passwordResetToken = req.params.resetToken;
  console.log(passwordResetToken);
  const getUser = await User.findOne({ passwordResetToken });
  if (!getUser) {
    return next(appError(404, "Link Already Usesd"));
  }

  const newPassword = getUser.createHashedPassword(req.body.password);

  const updatePassword = await User.findOneAndUpdate(
    { passwordResetToken },
    {
      passwordResetToken: "",
      password: newPassword,
    },
    {
      new: true,
    }
  );

  if (!updatePassword) {
    return next(appError(400, "Password did not update"));
  }
  return appStatus(200, "Password Successfully Updated", "", res);
});

//user update
const updateProfile = tryCatch(async (req, res, next) => {
  const _id = req.params._id;
  const data = req.body;
  const image = {};
  const options = {
    use_filename: true,
    unique_filename: true,
    overwrite: true,
  };

  const ifUser = await User.findById(_id);
  if (!ifUser) {
    return next(new Error("User Not Found"));
  }

  const path = req?.file?.path;

  if (path) {
    await cloudinary.uploader.destroy(ifUser.image.public_id, options);

    const result = await cloudinary.uploader.upload(path, options);
    image.public_id = result.public_id;
    image.url = result.url;
    image.secure_url = result.secure_url;
  }
  if (data.password) {
    try {
      const newPassword = await ifUser.createHashedPassword(data.password);
      data.password = newPassword;
    } catch (error) {
      return next(new Error("Error hashing password"));
    }
  }
  const userUpdate = await User.findOneAndUpdate(
    { _id },
    { ...data },
    { new: true }
  );

  if (!userUpdate) {
    return next(appError(400, "Update Failed"));
  }

  return appStatus(200, "Updated", userUpdate, res);
});
// user find
const singleUser = tryCatch(async (req, res, next) => {
  const _id = req.params._id;

  const ifUser = await User.findById(_id);

  if (!ifUser) {
    return next(appError(404, "User Not Exist"));
  }
  return appStatus(200, `${ifUser.name} Found`, ifUser, res);
});

const allUser = tryCatch(async (req, res, next) => {
  const { query, purchase } = req.query;

  let getAll;

  if (query) {
    const regexQuery = new RegExp(query, "i");
    getAll = await User.find({
      $or: [
        { email: { $regex: regexQuery } },
        { address: { $regex: regexQuery } },
        { name: { $regex: regexQuery } },
        { phone: { $regex: regexQuery } },
        { area: { $regex: regexQuery } },
        { city: { $regex: regexQuery } },
        { shippingAddress: { $regex: regexQuery } },
        { role: { $regex: regexQuery } },
        // { isVerified: Boolean(query) },
        // { isAdmin: Boolean(query) },

        // !isNaN(parseInt(query)) && {
        //   orderCount: `${parseInt("0")}${parseInt(query)}`,
        // },
      ].filter((condition) => condition),
    });
  } else {
    getAll = await User.find();
  }

  if (getAll.length === 0) {
    return next(appError(400, "No user"));
  }
  if (purchase !== "") {
    let arr = [];
    if (purchase === ">") {
      arr = getAll.filter((user) => user.orderCount >= 5);
    }
    if (purchase === "<") {
      arr = getAll.filter((user) => user.orderCount < 5 && user.orderCount > 0);
    }
    if (purchase === "0") {
      arr = getAll.filter((user) => user.orderCount === 0);
    }
    //console.log(arr);
    res.locals.data = arr;
    next();
    return;
  }
  res.locals.data = getAll;
  next();
});
// single delete user
const deleteUser = tryCatch(async (req, res, next) => {
  const _id = req.params._id;

  const executeUser = await User.findByIdAndDelete(_id);
  if (!executeUser) {
    return next(appError(404, "User Not Exist"));
  }

  return appStatus(200, `${executeUser.name} Deleted`, "", res);
});
// many user delete
const deleteMAnyUser = tryCatch(async (req, res, next) => {
  // const ids = req.body.ids;
  const { idList } = req.body;

  let arr = [];
  for (const _id of idList) {
    const executeUser = await User.findByIdAndDelete(_id);
    if (!executeUser) {
      return next(appError(404, "User Not Exist"));
    }
    arr.push(executeUser.name);
  }
  return appStatus(200, `${arr} Deleted`, "", res);
});

// update role
const roleUpdate = tryCatch(async (req, res, next) => {
  const { _id, role } = req.params;

  const roleUp = await User.findByIdAndUpdate(
    _id,
    { role: role, isAdmin: true },
    { new: true }
  );

  if (!roleUp) {
    return next(appError(400, "Failed to Update"));
  }

  appStatus(200, "Updated", roleUp, res);
});
// loginSession
const loginSession = tryCatch(async (req, res, next) => {
  const { token } = req?.params;
  // console.log(token);
  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    console.log(decoded);
    if (decoded) return appStatus(200, "Loging", decoded, res);
  } catch (error) {
    console.log(error.name);
    if (error.name === "TokenExpiredError") {
      return res.status(403).send(`/login`);
    } else {
      throw error;
    }
  }
});
module.exports = {
  signUp,
  login,
  verifyUser,
  resetPasswordRequest,
  setNewPassword,
  updateProfile,
  singleUser,
  allUser,
  deleteUser,
  deleteMAnyUser,
  roleUpdate,
  loginSession,
};
