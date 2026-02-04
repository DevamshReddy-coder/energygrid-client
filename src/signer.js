// src/signer.js

const crypto = require("crypto");
const { TOKEN } = require("./config");

function generateHeaders(url) {
  const timestamp = Date.now().toString();

  const signature = crypto
    .createHash("md5")
    .update(url + TOKEN + timestamp)
    .digest("hex");

  return {
    timestamp,
    signature,
  };
}

module.exports = { generateHeaders };
