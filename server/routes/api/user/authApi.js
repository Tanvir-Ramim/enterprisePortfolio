const express = require("express");
const passport = require("passport");
const _ = express.Router();
const isExist = require("../../../middleware/isUserExist");
const emailVerificationLink = require("../../../utils/sendEamil");
const {
  signUp,
  login,
  verifyUser,
  resetPasswordRequest,
  setNewPassword,
  loginSession,
} = require("../../../controller/authController");
_.get("/login-session/:token", loginSession);
_.post("/signup", isExist, signUp, emailVerificationLink);
_.post("/login", login, emailVerificationLink);
_.get("/verify/:verificationToken", verifyUser);
_.post("/reset-password-request", resetPasswordRequest, emailVerificationLink);
_.post("/set-new-password/:resetToken", setNewPassword);

// Google Login Routes
_.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
_.get(
  "/google/callback",
  passport.authenticate("google", {
    successRedirect: `${process.env.CLIENT_URL}/login`,
    failureRedirect: "/api/v1/user/login/failed",
  })
);

// Facebook Login Routes
_.get(
  "/facebook",
  passport.authenticate("facebook", {
    scope: ["id", "displayName", "photos", "email"],
  })
);
_.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    successRedirect: `${process.env.CLIENT_URL}/login`,
    failureRedirect: "/api/v1/user/login/failed",
  })
);
module.exports = _;
