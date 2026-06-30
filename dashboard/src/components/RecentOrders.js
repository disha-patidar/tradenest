import React, { useEffect, useState } from "react";
import API from "../api/axios";

const RecentOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders?limit=5");
      setOrders(res.data.orders);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-body">
        <h5 className="mb-3">Recent Orders</h5>

        {orders.length === 0 ? (
          <p className="text-muted">No recent orders</p>
        ) : (
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Stock</th>
                <th>Type</th>
                <th>Qty</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.stock}</td>

                  <td>
                    <span
                      className={`badge ${
                        order.mode === "BUY" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {order.mode}
                    </span>
                  </td>

                  <td>{order.qty}</td>

                  <td>₹{order.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default RecentOrders;
