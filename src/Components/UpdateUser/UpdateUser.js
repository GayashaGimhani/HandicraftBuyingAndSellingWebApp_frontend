import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function UpdateUser() {
  const [inputs, setInputs] = useState({
    name: "",
    gmail: "",
    phoneNumber: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch user data
  useEffect(() => {
    const fetchHandler = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/users/${id}`);
        if (res.data.user) {
          setInputs({
            name: res.data.user.name || "",
            gmail: res.data.user.gmail || "",
            phoneNumber: res.data.user.phoneNumber?.toString() || "",
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchHandler();
  }, [id]);

  // Validate form fields
  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    // Name validation
    if (!inputs.name || inputs.name.trim() === "") {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    // Email validation
    if (!inputs.gmail || inputs.gmail.trim() === "") {
      tempErrors.gmail = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(inputs.gmail)) {
      tempErrors.gmail = "Email is invalid";
      isValid = false;
    }

    // Phone number validation
    const phoneStr = String(inputs.phoneNumber);
    if (!phoneStr || phoneStr.trim() === "") {
      tempErrors.phoneNumber = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10,}$/.test(phoneStr)) {
      tempErrors.phoneNumber = "Phone number is invalid";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Update user request
  const sendRequest = async () => {
    try {
      await axios.put(`http://localhost:5001/users/${id}`, {
        name: inputs.name,
        gmail: inputs.gmail,
        phoneNumber: inputs.phoneNumber,
      });
      alert("User updated successfully!");
      navigate("/userdetails");
    } catch (err) {
      console.error(err);
      alert("Failed to update user.");
    }
  };

  const handleChange = (e) => {
    setInputs((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      sendRequest();
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h3>Edit User</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name:</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    value={inputs.name}
                    onChange={handleChange}
                    required
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label">Email:</label>
                  <input
                    type="email"
                    name="gmail"
                    className={`form-control ${errors.gmail ? "is-invalid" : ""}`}
                    value={inputs.gmail}
                    onChange={handleChange}
                    required
                  />
                  {errors.gmail && <div className="invalid-feedback">{errors.gmail}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number:</label>
                  <input
                    type="text"
                    name="phoneNumber"
                    className={`form-control ${errors.phoneNumber ? "is-invalid" : ""}`}
                    value={inputs.phoneNumber}
                    onChange={handleChange}
                    required
                  />
                  {errors.phoneNumber && (
                    <div className="invalid-feedback">{errors.phoneNumber}</div>
                  )}
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-success">
                    Update
                  </button>
                </div>
              </form>
            </div>
            <div className="card-footer text-muted text-center">Edit user details</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdateUser;
