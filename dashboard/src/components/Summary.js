import React, { useEffect, useState } from "react";
import API from "../api/axios";
import DashboardCards from "./DashboardCards";
import RecentOrders from "./RecentOrders";
const Summary = () => {
  const [summary, setSummary] = useState({
    totalInvestment: 0,
    currentValue: 0,
    profit: 0,
    profitPercent: 0,
    availableBalance: 0,
    totalHoldings: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await API.get("/dashboard/summary");
        setSummary(res.data.summary);
      } catch (err) {
        console.log(err.response?.data || err.message);
      }
    };

    fetchSummary();
  }, []);

  return (
    <>
      <div className="username">
        <h6>Hi, User!</h6>
        <DashboardCards summary={summary} />
        <RecentOrders />
        <hr className="divider" />
      </div>

      {/* Equity */}
      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{summary.availableBalance.toFixed(2)}</h3>
            <p>Available Balance</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Portfolio Value <span>₹{summary.currentValue.toFixed(2)}</span>
            </p>

            <p>
              Investment <span>₹{summary.totalInvestment.toFixed(2)}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>

      {/* Holdings */}
      <div className="section">
        <span>
          <p>Holdings ({summary.totalHoldings})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={summary.profit >= 0 ? "profit" : "loss"}>
              ₹{summary.profit.toFixed(2)}
              <small> ({summary.profitPercent}%)</small>
            </h3>

            <p>Total P&amp;L</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Current Value <span>₹{summary.currentValue.toFixed(2)}</span>
            </p>

            <p>
              Investment <span>₹{summary.totalInvestment.toFixed(2)}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
