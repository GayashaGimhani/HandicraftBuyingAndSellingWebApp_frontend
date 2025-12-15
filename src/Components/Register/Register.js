// Register.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    gmail: "",
    phoneNumber: "",
    password: "",
    conPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = async () => {
    const newErrors = {};

    // Name validation
    if (!form.name.trim()) newErrors.name = "Name is required";

    // Gmail validation
    if (!form.gmail) {
      newErrors.gmail = "Email is required";
    } else {
      // Check valid email format with only lowercase letters
      const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
      if (!emailRegex.test(form.gmail)) {
        newErrors.gmail = "Email must be lowercase and in valid format";
      } else {
        // Optional: check uniqueness via backend
        try {
          const res = await axios.get(`http://localhost:5001/users?email=${form.gmail}`);
          if (res.data.exists) newErrors.gmail = "Email already registered";
        } catch (err) {
          console.error("Error checking email uniqueness:", err);
        }
      }
    }

    // Phone number validation
    if (!form.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    }

    // Password validation
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6 || form.password.length > 12) {
      newErrors.password = "Password must be 6-12 characters";
    }

    // Confirm password
    if (form.password !== form.conPassword) {
      newErrors.conPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await validateForm()) {
      try {
        const res = await axios.post("http://localhost:5001/register", form);
        if (res.data.status === "Ok") {
          alert("Registration successful!");
          navigate("/log"); // Redirect to login page
        } else {
          alert(res.data.message || "Registration failed");
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow" style={{ backgroundColor: "#f3e5f5" }}>
            <div className="card-body">
              <h2 className="text-center mb-4">Register</h2>
              <form onSubmit={handleSubmit}>
               
                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Name"
                    value={form.name}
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
                    value={form.gmail}
                    onChange={handleChange}
                  />
                  {errors.gmail && <small className="text-danger">{errors.gmail}</small>}
                </div>

              
                <div className="mb-3">
                  <input
                    type="text"
                    name="phoneNumber"
                    className="form-control"
                    placeholder="Phone Number (10 digits)"
                    value={form.phoneNumber}
                    onChange={handleChange}
                  />
                  {errors.phoneNumber && <small className="text-danger">{errors.phoneNumber}</small>}
                </div>

              
                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Password (6-12 characters)"
                    value={form.password}
                    onChange={handleChange}
                  />
                  {errors.password && <small className="text-danger">{errors.password}</small>}
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="conPassword"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={form.conPassword}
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
  );
}

export default Register;
