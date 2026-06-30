import React from "react";
import {
  AccountBalanceWallet,
  TrendingUp,
  Savings,
  ShowChart,
} from "@mui/icons-material";

const DashboardCards = ({ summary }) => {
  const cards = [
    {
      title: "Portfolio Value",
      value: `₹${summary.currentValue.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: <TrendingUp style={{ fontSize: 35, color: "#1976d2" }} />,
      color: "#1976d2",
    },
    {
      title: "Available Balance",
      value: `₹${summary.availableBalance.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: <AccountBalanceWallet style={{ fontSize: 35, color: "#2e7d32" }} />,
      color: "#2e7d32",
    },
    {
      title: "Investment",
      value: `₹${summary.totalInvestment.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      icon: <Savings style={{ fontSize: 35, color: "#f57c00" }} />,
      color: "#f57c00",
    },
    {
      title: "Total P&L",
      value: `₹${summary.profit.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
      })}`,
      extra: `${summary.profitPercent}%`,
      icon: (
        <ShowChart
          style={{
            fontSize: 35,
            color: summary.profit >= 0 ? "#2e7d32" : "#d32f2f",
          }}
        />
      ),
      color: summary.profit >= 0 ? "#2e7d32" : "#d32f2f",
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((card, index) => (
        <div className="col-lg-3 col-md-6" key={index}>
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "16px",
              transition: "0.3s",
              cursor: "pointer",
            }}
          >
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <p className="text-muted mb-1">{card.title}</p>

                <h4
                  style={{
                    color: card.color,
                    fontWeight: "700",
                  }}
                >
                  {card.value}
                </h4>

                {card.extra && (
                  <small
                    style={{
                      color: card.color,
                      fontWeight: "600",
                    }}
                  >
                    {card.extra}
                  </small>
                )}
              </div>

              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
