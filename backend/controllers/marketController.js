const axios = require("axios");

const getQuote = async (req, res) => {
  try {
    const symbol = req.params.symbol;

    console.log("API KEY:", process.env.TWELVEDATA_API_KEY);

    const response = await axios.get("https://api.twelvedata.com/price", {
      params: {
        symbol,
        apikey: process.env.TWELVEDATA_API_KEY,
      },
    });

    console.log(response.data);

    res.json({
      success: true,
      quote: response.data,
    });
  } catch (err) {
    console.log(err.response?.data); // VERY IMPORTANT
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = { getQuote };
