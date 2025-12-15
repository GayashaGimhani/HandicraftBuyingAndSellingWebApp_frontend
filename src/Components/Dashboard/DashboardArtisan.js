// src/Components/Dashboard/DashboardArtisan.js

import { useNavigate } from "react-router-dom";
import Nav from "../Nav/Nav";
import 'bootstrap/dist/css/bootstrap.min.css';

function DashboardArtisan() {
  const navigate = useNavigate();

  return (
    <div>
      <Nav />

      <div className="container mt-5">
        <h1 className="mb-4 text-center">Artisan Dashboard</h1>

        <div className="d-flex justify-content-center gap-3">
          <button 
            className="btn btn-primary"
            onClick={() => navigate("/profile")}
          >
            Profile
          </button>

          <button 
            className="btn btn-secondary"
            onClick={() => navigate("/history")} // Assuming you have a history route
          >
            History
          </button>
        </div>
      </div>
    </div>
  );
}

export default DashboardArtisan;
