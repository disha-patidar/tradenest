const { HoldingsModel } = require("../model/HoldingsModel");
const User = require("../model/UserModel");

const getDashboardSummary = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const holdings = await HoldingsModel.find({
      userId: req.user.id,
    });

    let totalInvestment = 0;
    let currentValue = 0;

    holdings.forEach((holding) => {
      totalInvestment += holding.avg * holding.qty;
      currentValue += holding.price * holding.qty;
    });

    const profit = currentValue - totalInvestment;

    const profitPercent =
      totalInvestment > 0 ? ((profit / totalInvestment) * 100).toFixed(2) : 0;

    res.status(200).json({
      success: true,
      summary: {
        totalInvestment,
        currentValue,
        profit,
        profitPercent,
        availableBalance: user.balance,
        totalHoldings: holdings.length,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
};
