const { OrdersModel } = require("../model/OrdersModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const User = require("../model/UserModel");
const buyStock = async (req, res) => {
  try {
    const { stock, qty, price } = req.body;

    const user = await User.findById(req.user.id);

    const totalAmount = qty * price;

    if (user.balance < totalAmount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient Balance",
      });
    }

    user.balance -= totalAmount;
    await user.save();

    await OrdersModel.create({
      userId: req.user.id,
      stock,
      qty,
      price,
      mode: "BUY",
      status: "COMPLETED",
    });

    let holding = await HoldingsModel.findOne({
      userId: req.user.id,
      name: stock,
    });

    if (holding) {
      const totalQty = holding.qty + qty;

      const newAvg = (holding.qty * holding.avg + qty * price) / totalQty;

      holding.qty = totalQty;
      holding.avg = newAvg;
      holding.price = price;

      await holding.save();
    } else {
      await HoldingsModel.create({
        userId: req.user.id,
        name: stock,
        qty,
        avg: price,
        price,
        net: "0%",
        day: "0%",
      });
    }

    res.status(201).json({
      success: true,
      message: "Stock bought successfully",
      balance: user.balance,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
const getOrders = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 0;

    let query = OrdersModel.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (limit > 0) {
      query = query.limit(limit);
    }

    const orders = await query;

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
const sellStock = async (req, res) => {
  try {
    const { stock, qty, price } = req.body;

    const holding = await HoldingsModel.findOne({
      userId: req.user.id,
      name: stock,
    });

    if (!holding) {
      return res.status(404).json({
        success: false,
        message: "You don't own this stock.",
      });
    }

    if (holding.qty < qty) {
      return res.status(400).json({
        success: false,
        message: "Insufficient quantity.",
      });
    }

    const user = await User.findById(req.user.id);

    const totalAmount = qty * price;

    user.balance += totalAmount;
    await user.save();

    await OrdersModel.create({
      userId: req.user.id,
      stock,
      qty,
      price,
      mode: "SELL",
      status: "COMPLETED",
    });

    holding.qty -= qty;
    holding.price = price;

    if (holding.qty === 0) {
      await HoldingsModel.deleteOne({
        _id: holding._id,
      });
    } else {
      await holding.save();
    }

    res.status(200).json({
      success: true,
      message: "Stock sold successfully",
      balance: user.balance,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  buyStock,
  getOrders,
  sellStock,
};
