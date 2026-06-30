import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", formData);

      console.log("Login Response:", res.data);

      const token = res.data.token;

      console.log("Token:", token);

      localStorage.setItem("token", token);
      console.log("Login Response:", res.data);
      console.log("Token:", token);
      console.log("Redirect URL:", `http://localhost:3001/?token=${token}`);

      window.location.replace(`http://localhost:3001/?token=${token}`);

      // IMPORTANT: Don't write anything after this.
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Invalid Email or Password",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center py-5">
        <div className="col-lg-5 text-center">
          <img
            src="media/images/signup.png"
            alt="Login"
            className="img-fluid"
          />
        </div>

        <div className="col-lg-5">
          <h2 className="mb-3">Login to your account</h2>

          <p className="text-muted mb-4">
            Welcome back! Please login to continue.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>

              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>

              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button className="btn btn-primary w-100 py-2" disabled={loading}>
              {loading ? "Logging In..." : "Login"}
            </button>
          </form>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/signup" className="text-decoration-none">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
