const mongoose = require("mongoose");
const { Schema } = mongoose;
const validator = require("validator");
const bcrypt = require("bcryptjs");

const userSchema = mongoose.Schema(
  {
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
    },
    password: {
      type: String,
      // required: [true, 'Password is required'],
    },
    address: {
      type: String,
    },
    city: {
      type: String,
    },
    area: {
      type: String,
    },
    confirmPassword: {
      type: String,

      validate: {
        validator: function (value) {
          return value === this.password;
        },
        message: "Password don't match",
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["activeUser", "guestUser", "Admin", "superAdmin"],
      default: "guestUser",
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    name: {
      type: String,
      required: [true, "Please provide firstname"],
      trim: true,
      minLength: [3, "Name must at least 3 character"],
      maxLength: [50, "name is too large"],
    },

    phone: {
      type: String,
    },
    orderList: { type: Schema.Types.ObjectId, ref: "Order" },
    orderCount: { type: Number, default: 0 },
    shippingAddress: String,
    token: String,
    image: {
      type: String,
      validate: [validator.isURL, "Please provide a valid url"],
    },
    facebookId: String,
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  { timestamps: true }
);

userSchema.pre("save", function (next) {
  const password = this.password;
  if (password) {
    const hashedPassword = bcrypt.hashSync(password);

    this.password = hashedPassword;
    this.confirmPassword = undefined;
    next();
  } else {
    next();
  }
});

userSchema.methods.comparePassword = function (password, hash) {
  const isPasswordValid = bcrypt.compareSync(password, hash);
  return isPasswordValid;
};
userSchema.methods.createHashedPassword = function (password) {
  const hashedPassword = bcrypt.hashSync(password);
  return hashedPassword;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
