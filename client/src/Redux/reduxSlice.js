import { toast } from "react-hot-toast";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  product: [],
  order: [],
  wishlist: [],
  compare: [],
  setSuggestions: [],
  user: {
    email: "",
    phone: "",
    userId: "",
    role: "",
    name: "",
  },
  renderr: [""],
  subTotal: 0,
  ship: {
    unit: 0,
    weight: 0,
    cost: 0,
    type: "",
  },
  priceInfo: {
    actulPrice: 0,
    offerPrice: 0,
    discount: 0,
    quantity: 0,
    perKg: 0,
    totalweight: 0,
    shippingCost: 0,
    totalCost: 0,
    type: "",
    coupon: {
      totalCoupon: 0,
      couponDiscount: 0,
      list: [],
    },
    festive: {
      festiveProduct: 0,
      festiveDiscount: 0,
      list: [],
    },
  },
  loginSession: 0,
};

export const reduxSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    //? ##### card start #########################################################
    addToCart: (state, action) => {
      const item = state?.product?.find(
        (item) => item.item._id === action.payload.item._id
      );
      //

      if (item !== undefined && item?.item?._id !== "") {
        if (item?.quantity) item.quantity = action.payload.quantity;
      } else {
        state?.product?.push(action.payload);
        toast.success("Product added to cart");
      }
    },

    subTotal: (state, action) => {
      // console.log(action.payload);
      const total = action?.payload?.reduce((acc, curr) => {
        if (curr.item.isProductOccasion && !curr.isCouponApplied) {
          return acc + curr.item.productOccasionally.offerPrice * curr.quantity;
        } else if (curr.isCouponApplied) {
          return acc + curr.item.couponPrice * curr.quantity;
        } else if (!curr.item.isProductOccasion && !curr.isCouponApplied) {
          return acc + curr.item.price * curr.quantity;
        }
      }, 0);

      return {
        ...state,
        subTotal: total,
      };
    },
    priceInfo: (state, action) => {
      const regular = state?.product?.reduce((acc, curr) => {
        return acc + (curr.item.price + curr.item.discount) * curr.quantity;
      }, 0);

      const quantity = state?.product?.reduce((acc, curr) => {
        return acc + curr.quantity;
      }, 0);

      const couponProduct = state?.product?.reduce((acc, curr) => {
        if (curr.isCouponApplied) {
          return acc + 1;
        }
        return acc;
      }, 0);

      const couponDis = state?.product?.reduce((acc, curr) => {
        if (curr.isCouponApplied) {
          return (
            acc + (curr.item.price - curr.item.couponPrice) * curr.quantity
          );
        }
        return acc;
      }, 0);

      const couponProductList = state?.product
        ?.filter((item) => item.isCouponApplied)
        ?.map((item) => ({
          productName: item.item.productName,
          discount: item.item.price - item.item.couponPrice,
          productPrice: item.item.price,
          disCountPrice: item.item.couponPrice,
        }));
      // festive product

      const festiveProduct = state?.product?.reduce((acc, curr) => {
        if (curr.item.isProductOccasion) {
          return acc + 1;
        }
        return acc;
      }, 0);

      const festiveDis = state.product.reduce((acc, curr) => {
        if (curr.item.isProductOccasion) {
          return (
            acc +
            (curr.item.price - curr.item.productOccasionally.offerPrice) *
              curr.quantity
          );
        }
        return acc;
      }, 0);
      const festiveProductList = state.product
        .filter((item) => item.item.isProductOccasion)
        .map((item) => ({
          productName: item.item.productName,
          discount: item.item.price - item.item.productOccasionally.offerPrice,
          productPrice: item.item.price,
          disCountPrice: item.item.productOccasionally.offerPrice,
        }));

      return {
        ...state,
        priceInfo: {
          actualPrice: regular,
          offerPrice: state.subTotal || 0,
          discount: regular - (state.subTotal || 0),
          quantity: quantity,
          perKg: state.ship.unit || 0,
          totalweight: state.ship.weight || 0,
          shippingCost: state.ship.cost || 0,
          shippingType: state.ship.type || "",
          totalCost: (state.subTotal || 0) + (state.ship.cost || 0),
          coupon: {
            couponProduct: couponProduct,
            couponDiscount: couponDis,
            list: couponProductList,
          },
          festive: {
            festiveProduct: festiveProduct,
            festiveDiscount: festiveDis,
            list: festiveProductList,
          },
        },
      };
    },

    updateTotal: (state, action) => {
      const mx = action.payload;
      console.log(mx);
      if (mx > 0) {
        state.subTotal = mx;
      }
    },
    couponDis: (state, action) => {
      const couponAmount = action.payload.coupon;
      if (couponAmount > 0) {
        // Update product's isProductCoupon if needed
        const updatedProducts = state.product.map((item) => {
          // console.log(action.payload);
          if (item.item._id === action.payload.item.item._id) {
            // console.log("ami");
            const mx = item.item.price + item.item.discount - couponAmount;
            return {
              ...item,
              isCouponApplied: true,
              item: {
                ...item.item,
                isProductCoupon: false,
                couponPrice: mx,
                // Assuming you want to set it to false
              },
            };
          }
          // console.log("ami2");
          return item;
        });
        // console.log("ami3");
        return {
          ...state,
          product: updatedProducts,
        };
      }
      return state; // Return the original state if no coupon is applied
    },
    incrementProduct: (state, action) => {
      const item = state.product.find(
        (item) => item.item._id === action.payload.item._id
      );
      if (item !== undefined && item?.item?._id !== "") {
        item.quantity++;
      }
    },
    decrementCart: (state, action) => {
      const item = state.product.find(
        (item) => item.item._id === action.payload.item._id
      );
      if (item === undefined && item?.item?._id === "") {
        return;
      }
      if (item.quantity === 1) {
        item.quantity = 1;
      } else {
        item.quantity--;
      }
    },
    deleteCart: (state, action) => {
      const deletedItem = state.product.find(
        (item) => item.item._id === action.payload.item._id
      );

      state.product = state.product?.filter(
        (item) => item.item._id !== action.payload.item._id
      );
    },
    resetCart: (state, action) => {
      state.product = [];
      state.priceInfo = {};
      state.ship = {};
      state.subTotal = 0;
      state.order = [];
    },
    render: (state, action) => {
      state.renderr = action.payload;
    },
    //? ##### card end #########################################################
    //? ##### wishlist start #########################################################
    addToWish: (state, action) => {
      const item = state.wishlist.find(
        (item) => item._id === action.payload._id
      );

      if (item !== undefined && item?._id !== "") {
        return;
      } else {
        state.wishlist.push(action.payload);
        toast.success("Product added to wishlist");
      }
    },
    deleteWish: (state, action) => {
      const deletedItem = state.wishlist.find(
        (item) => item._id === action.payload._id
      );

      state.wishlist = state.wishlist?.filter(
        (item) => item._id !== action.payload._id
      );
    },
    rendWish: (state, action) => {
      console.log(action.payload);
      state.wishlist = [];
    },
    //? ##### wishlist end ########################################################

    //? ##### compare start ##################################
    addToCompare: (state, action) => {
      const item = state.compare.find(
        (item) => item._id === action.payload._id
      );

      if (item !== undefined && item?._id !== "") {
        return;
      } else {
        state.compare.push(action.payload);
        toast.success("Product added to compare list");
      }
    },
    deleteCompare: (state, action) => {
      const deletedItem = state.compare.find(
        (item) => item._id === action.payload._id
      );

      state.compare = state.compare?.filter(
        (item) => item._id !== action.payload._id
      );
    },
    //? #####  compare end ###################################

    //? ##### order ###################################
    setOrder: (state, action) => {
      state.order = action.payload;
    },
    //? ##### order ###################################
    shipping: (state, action) => {
      const total = state.product.reduce((acc, curr) => {
        return acc + curr.item.weight * curr.quantity;
      }, 0);
      state.ship = {
        unit: action.payload[0],
        weight: total,
        type: action.payload[1] !== " " ? action.payload[1] : "Not Selected",
        cost: total * (action.payload[0] > 0 ? action.payload[0] : 0),
      };
    },
    //? ################ loginSession#######
    setUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state, action) => {
      state.user = {
        email: "",
        phone: "",
        userId: "",
        role: "",
        name: "",
      };
      state.loginSession = 0;
    },
    loginSession: (state, action) => {
      state.loginSession = action.payload;
    },
    countdownLoginSession: (state) => {
      if (state.loginSession !== null && state.loginSession > 0) {
        state.loginSession -= 1; // Decrement the remaining session time by 1 second
      }
    },

    setSuggestions: (state, action) => {
      const text = state?.setSuggestions?.some(
        (item) => item === action?.payload
      );
      if (!text) {
        state.setSuggestions.push(action.payload);
      }
    },
    delSuggestion: (state, action) => {
      state.setSuggestions = state?.setSuggestions?.filter(
        (item) => item !== action?.payload
      );
    },
  },
});

export const {
  addToCart,
  subTotal,
  incrementProduct,
  decrementCart,
  deleteCart,
  resetCart,
  renderr,
  setUser,
  addToWish,
  deleteWish,
  addToCompare,
  deleteCompare,
  rendWish,
  couponDis,
  setOrder,
  updateTotal,
  shipping,
  priceInfo,
  loginSession,
  countdownLoginSession,
  logout,
  setSuggestions,
  delSuggestion,
} = reduxSlice.actions;

export default reduxSlice.reducer;
