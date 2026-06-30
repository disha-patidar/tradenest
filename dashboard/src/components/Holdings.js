import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const navigate = useNavigate();

  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const res = await API.get("/holdings");
        setAllHoldings(res.data.holdings);
      } catch (err) {
        console.log(err.response?.data);

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();
  }, [navigate]);

  if (loading) {
    return <h3 className="text-center mt-5">Loading Holdings...</h3>;
  }

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255,99,132,0.5)",
      },
    ],
  };

  // Portfolio Summary
  const totalInvestment = allHoldings.reduce(
    (total, stock) => total + stock.avg * stock.qty,
    0,
  );

  const currentValue = allHoldings.reduce(
    (total, stock) => total + stock.price * stock.qty,
    0,
  );

  const pnl = currentValue - totalInvestment;

  const pnlPercent =
    totalInvestment > 0 ? ((pnl / totalInvestment) * 100).toFixed(2) : "0.00";

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. Cost</th>
              <th>LTP</th>
              <th>Current Value</th>
              <th>P&L</th>
              <th>Net Chg.</th>
              <th>Day Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock) => {
              const currentValue = stock.price * stock.qty;

              const profit = currentValue - stock.avg * stock.qty;

              const isProfit = profit >= 0;

              return (
                <tr key={stock._id}>
                  <td>{stock.name}</td>

                  <td>{stock.qty}</td>

                  <td>₹{Number(stock.avg).toFixed(2)}</td>

                  <td>₹{Number(stock.price).toFixed(2)}</td>

                  <td>₹{currentValue.toFixed(2)}</td>

                  <td className={isProfit ? "profit" : "loss"}>
                    ₹{profit.toFixed(2)}
                  </td>

                  <td className={isProfit ? "profit" : "loss"}>{stock.net}</td>

                  <td className={stock.day.includes("-") ? "loss" : "profit"}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row mt-4">
        <div className="col">
          <h5>₹{totalInvestment.toFixed(2)}</h5>

          <p>Total Investment</p>
        </div>

        <div className="col">
          <h5>₹{currentValue.toFixed(2)}</h5>

          <p>Current Value</p>
        </div>

        <div className="col">
          <h5 className={pnl >= 0 ? "profit" : "loss"}>
            ₹{pnl.toFixed(2)} ({pnlPercent}%)
          </h5>

          <p>Total P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
