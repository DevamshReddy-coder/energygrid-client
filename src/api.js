// src/api.js

const axios = require("axios");
const { BASE_URL, ENDPOINT } = require("./config");
const { generateHeaders } = require("./signer");

async function fetchDeviceData(snList) {
  const url = ENDPOINT; // important: signature uses only the endpoint path

  const headers = generateHeaders(url);

  const response = await axios.post(
    BASE_URL + ENDPOINT,
    { sn_list: snList },
    { headers }
  );

  return response.data;
}

module.exports = { fetchDeviceData };
