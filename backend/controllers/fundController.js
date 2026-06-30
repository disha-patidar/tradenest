const User = require("../model/UserModel");

// Get Balance
const getBalance = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.json({
      success: true,
      balance: user.balance,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Deposit
const depositMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findById(req.user.id);

    user.balance += Number(amount);

    await user.save();

    res.json({
      success: true,
      balance: user.balance,
      message: "Money Added Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Withdraw
const withdrawMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findById(req.user.id);

    if (user.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient Balance",
      });
    }

    user.balance -= Number(amount);

    await user.save();

    res.json({
      success: true,
      balance: user.balance,
      message: "Money Withdrawn",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getBalance,
  depositMoney,
  withdrawMoney,
};
