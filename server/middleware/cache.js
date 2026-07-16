const NodeCache = require("node-cache");
const cache = new NodeCache({ stdTTL: 10 });
const appStatus = require("../utils/appStatus");

// Middleware to handle caching for GET requests
const ifCache = (req, res, next) => {
  const key = req.originalUrl;

  const cachedData = cache.get(key);

  if (cachedData) {
    return appStatus(
      200,
      `Total ${key.split("/").pop()}-in cache: ${
        (cachedData[0]?.totalProduct || cachedData[0]?.totalCategory) ??
        cachedData.length
      }`,
      cachedData,
      res
    );
  }

  next();
};

// Middleware to cache data for GET requests
const setCache = (req, res, next) => {
  const key = req.originalUrl;

  const responseData = res.locals.data;

  cache.set(key, responseData);

  appStatus(
    200,
    `Total ${key.split("/").pop()} -in database:  ${
      (responseData[0]?.totalProduct || responseData[0]?.totalCategory) ??
      responseData.length
    }`,
    responseData,
    res
  );
};

module.exports = { ifCache, setCache };
