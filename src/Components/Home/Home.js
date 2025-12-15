import React from "react";
import Nav from "../Nav/Nav";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  return (
    <div className="bg-light min-vh-100">
      <Nav />
      <div className="container text-center py-5">
        <h1 className="display-4 fw-bold text-primary mb-3">Welcome to Our Platform</h1>
        <p className="lead text-muted mb-4">
          Manage your profile, explore artisans, and experience beautiful handcrafted creations.
        </p>
        <button className="btn btn-primary btn-lg shadow">Explore Now</button>
      </div>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title text-primary">User Management</h5>
                <p className="card-text text-muted">
                  Update your profile and manage your account securely.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title text-primary">Artisan Profiles</h5>
                <p className="card-text text-muted">
                  Discover creative artisans and explore their handmade works.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title text-primary">Secure Payments</h5>
                <p className="card-text text-muted">
                  Safe and reliable transactions for all your purchases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center py-3 bg-white text-muted border-top">
        © {new Date().getFullYear()} Crafted With ❤️ by Gayasha Gimhani
      </footer>
    </div>
  );
}

export default Home;
