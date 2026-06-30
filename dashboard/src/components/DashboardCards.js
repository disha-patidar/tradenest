import React from "react";

const DashboardCards = ({ summary }) => {
  return (
    <div className="row g-4 mb-4">
      <div className="col-md-6 col-lg-3">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h6 className="text-muted">Portfolio Value</h6>
            <h3>₹{summary.currentValue.toFixed(2)}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h6 className="text-muted">Available Balance</h6>
            <h3>₹{summary.availableBalance.toFixed(2)}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h6 className="text-muted">Investment</h6>
            <h3>₹{summary.totalInvestment.toFixed(2)}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h6 className="text-muted">Total P&amp;L</h6>

            <h3
              className={summary.profit >= 0 ? "text-success" : "text-danger"}
            >
              ₹{summary.profit.toFixed(2)}
            </h3>

            <small
              className={summary.profit >= 0 ? "text-success" : "text-danger"}
            >
              {summary.profitPercent}%
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
