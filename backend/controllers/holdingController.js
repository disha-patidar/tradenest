const { HoldingsModel } = require("../model/HoldingsModel");

// Add Holding
const addHolding = async (req, res) => {
  try {
    const holding = await HoldingsModel.create({
      userId: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      success: true,
      holding,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Holdings
const getHoldings = async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      holdings,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Holding
const updateHolding = async (req, res) => {
  try {
    const holding = await HoldingsModel.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!holding) {
      return res.status(404).json({
        success: false,
        message: "Holding not found",
      });
    }

    res.status(200).json({
      success: true,
      holding,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Holding
const deleteHolding = async (req, res) => {
  try {
    const holding = await HoldingsModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!holding) {
      return res.status(404).json({
        success: false,
        message: "Holding not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Holding deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  addHolding,
  getHoldings,
  updateHolding,
  deleteHolding,
};
