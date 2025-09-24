import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../Nav/Nav";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function AddUser() {
  const history = useNavigate();
  const [inputs, setInputs] = useState({
    name: "",
    gmail: "",
    phoneNumber: "",
    password: "",
    conPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Name
    if (!inputs.name) newErrors.name = "Name is required";

    // Email
    if (!inputs.gmail) {
      newErrors.gmail = "Email is required";
    } else {
      const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
      if (!emailRegex.test(inputs.gmail)) {
        newErrors.gmail = "Email must be lowercase and in valid format";
      }
    }

    // Phone number
    if (!inputs.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(inputs.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be exactly 10 digits";
    }

    // Password
    if (!inputs.password) {
      newErrors.password = "Password is required";
    } else if (inputs.password.length < 6 || inputs.password.length > 12) {
      newErrors.password = "Password must be 6-12 characters long";
    }

    // Confirm Password
    if (!inputs.conPassword) {
      newErrors.conPassword = "Confirm password is required";
    } else if (inputs.password !== inputs.conPassword) {
      newErrors.conPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    sendRequest().then(() => history("/UserDetails"));
  };

  const sendRequest = async () => {
    await axios
      .post("http://localhost:5001/users", {
        name: String(inputs.name),
        gmail: String(inputs.gmail),
        phoneNumber: String(inputs.phoneNumber),
        password: String(inputs.password),
        conPassword: String(inputs.conPassword),
      })
      .then((res) => res.data);
  };

  return (
    <div>
      <Nav />
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow" style={{ backgroundColor: "#f3e5f5" }}>
              <div className="card-body">
                <h2 className="text-center mb-4">Add Artisan</h2>
                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="mb-3">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Name"
                      value={inputs.name}
                      onChange={handleChange}
                    />
                    {errors.name && <small className="text-danger">{errors.name}</small>}
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <input
                      type="email"
                      name="gmail"
                      className="form-control"
                      placeholder="Email (lowercase letters only)"
                      value={inputs.gmail}
                      onChange={handleChange}
                    />
                    {errors.gmail && <small className="text-danger">{errors.gmail}</small>}
                  </div>

               
                  <div className="mb-3">
                    <input
                      type="text"
                      name="phoneNumber"
                      className="form-control"
                      placeholder="Phone Number"
                      value={inputs.phoneNumber}
                      onChange={handleChange}
                    />
                    {errors.phoneNumber && <small className="text-danger">{errors.phoneNumber}</small>}
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      value={inputs.password}
                      onChange={handleChange}
                    />
                    {errors.password && <small className="text-danger">{errors.password}</small>}
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-3">
                    <input
                      type="password"
                      name="conPassword"
                      className="form-control"
                      placeholder="Confirm Password"
                      value={inputs.conPassword}
                      onChange={handleChange}
                    />
                    {errors.conPassword && <small className="text-danger">{errors.conPassword}</small>}
                  </div>

                  <button type="submit" className="btn btn-success w-100">
                    Register
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddUser;
