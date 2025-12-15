import React, { useState } from "react";
import axios from "axios";
import Nav from "../Nav/Nav"; // Optional: Add navbar if you want
import {useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [gmail, setGmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/forgot-password", { gmail });

      if (res.data.Status === "Ok") {  
        setMessage("Reset link sent! Check your email.");
        setTimeout(() => navigate("/log"), 2000); // redirect after 2 sec
      } else {
        setMessage(res.data.message || "Error sending reset link");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };
  return (
    <>
      <Nav /> {/* Optional navbar */}
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow" style={{ backgroundColor: "#f8f9fa" }}>
              <div className="card-body">
                <h2 className="text-center mb-4">Forgot Password</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={gmail}
                      onChange={(e) => setGmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary">
                      Send Reset Link
                    </button>
                  </div>
                </form>
                {message && <p className="mt-3 text-center text-success">{message}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;
