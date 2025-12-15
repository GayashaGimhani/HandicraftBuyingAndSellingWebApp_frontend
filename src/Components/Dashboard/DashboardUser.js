import { useNavigate } from "react-router-dom";
import Nav from "../Nav/Nav";
import "bootstrap/dist/css/bootstrap.min.css";

function DashboardUser() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Navbar */}
      <Nav />

      {/* Dashboard Content */}
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow p-4">
              <h1 className="text-center mb-4">User Dashboard</h1>
              <p className="text-center mb-4">
                Welcome! Here you can manage your profile and personal settings.
              </p>

              <div className="d-flex justify-content-center gap-3">
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate("/products")} // replace with actual route
                >
                  Products
                </button>

                <button 
                  className="btn btn-success btn-lg"
                  onClick={() => navigate("/profile")}
                >
                  Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardUser;
