const tryCatch = require("../utils/tryCatch");
const queryy = require("../utils/query");
const query = tryCatch(async (req, res, next) => {
  await queryy(req, res);
});

module.exports = query;
