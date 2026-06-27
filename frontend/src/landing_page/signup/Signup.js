import React from "react";

function Signup() {
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center py-5">
        <div className="col-lg-5 text-center">
          <img
            src="media/images/signup.png"
            alt="Signup"
            className="img-fluid"
          />
        </div>

        <div className="col-lg-5">
          <h2 className="mb-3">Open a free demat and trading account online</h2>

          <p className="text-muted mb-4">
            Start investing in stocks, mutual funds, ETFs, and more.
          </p>

          <form>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter your mobile number"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Create a password"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Create Account
            </button>
          </form>

          <p className="text-center mt-3">
            Already have an account?{" "}
            <a href="/" className="text-decoration-none">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
