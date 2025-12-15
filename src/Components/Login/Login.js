import React, { useState, useContext } from "react";
import axios from "axios"; 
import Nav from "../Nav/Nav";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext); // get login from context
  const navigate = useNavigate(); 
  const [form, setForm] = useState({ gmail: "", password: "" }); 
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.gmail) {
      newErrors.gmail = "Email is required";
    } else {
      const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
      if (!emailRegex.test(form.gmail)) {
        newErrors.gmail = "Email must be lowercase and in valid format";
      }
    }
    if (!form.password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await axios.post("http://localhost:5001/login", form);

      if (res.data.status === "Ok") {
        // Save token to localStorage
        localStorage.setItem("token", res.data.token);

        // Update AuthContext
        login(res.data.token);

        // Decode token to get role
        const decodedToken = JSON.parse(atob(res.data.token.split(".")[1]));
        const role = decodedToken.role || "user";
        localStorage.setItem("role", role);

        // Redirect based on role
        if (role === "admin") navigate("/dashboard");
        else if (role === "artisan") navigate("/dashboard/artisan");
        else navigate("/dashboard/user");
      } else {
        alert(res.data.err || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <>
  
      <Nav />

     
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow" style={{ backgroundColor: "#f3e5f5" }}>
              <div className="card-body">
                <h2 className="text-center mb-4">Login</h2>
                <form onSubmit={handleSubmit}>
              
                  <div className="mb-3">
                    <input
                      type="email"
                      name="gmail"
                      className="form-control"
                      placeholder="Email"
                      value={form.gmail}
                      onChange={handleChange}
                    />
                    {errors.gmail && <small className="text-danger">{errors.gmail}</small>}
                  </div>

                 
                  <div className="mb-3">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      value={form.password}
                      onChange={handleChange}
                    />
                    {errors.password && <small className="text-danger">{errors.password}</small>}
                  </div>

                  <button type="submit" className="btn btn-success w-100">
                    Login
                  </button>

                  <p className="mt-3 text-center">
                    <Link to="/forgot-password">Forgot Password?</Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
