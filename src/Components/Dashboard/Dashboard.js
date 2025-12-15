import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../Nav/Nav";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role || role !== "admin") {
      alert("Access denied! Only admins can access this page.");
      navigate("/profile");
    }
  }, [navigate]);

  return (
    <div>
      <Nav />

      <div className="container mt-5">
        <div className="text-center mb-4">
          <h1 className="display-5 fw-bold">Admin Dashboard</h1>
          <p className="text-muted">Manage users and artisans from here</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-lg p-4 rounded-4">
              <h4 className="text-center mb-4">Quick Actions</h4>

              <div className="d-grid gap-3">
               

            
                <button
                  className="btn btn-success btn-lg"
                  onClick={() => navigate("/userdetails")}
                >
                  👨‍🎨 Manage Artisan
                </button>

              
                <button
                  className="btn btn-info btn-lg text-white"
                  onClick={() => navigate("/usercdetails")}
                >
                  👤 Manage User
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
