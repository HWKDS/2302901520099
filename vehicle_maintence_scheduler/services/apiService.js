const axios = require("axios");

const BASE_URL = "http://4.224.186.213/evaluation-service";

const getHeaders = () => ({
  Authorization: `Bearer ${process.env.access_token}`,
});

async function getDepots() {
  const response = await axios.get(`${BASE_URL}/depots`, {
    headers: getHeaders(),
  });

  return response.data.depots;
}

async function getVehicles() {
  const response = await axios.get(`${BASE_URL}/vehicles`, {
    headers: getHeaders(),
  });

  return response.data.vehicles;
}

module.exports = {
  getDepots,
  getVehicles,
};
