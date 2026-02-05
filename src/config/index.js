const setting = require("./settings");
const network = require("./net.config");
const messageSetting = require("./messageSetting");
module.exports = Object.assign({}, setting, network, messageSetting);
