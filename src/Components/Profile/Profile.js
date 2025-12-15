import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from "../Nav/Nav";
import "bootstrap/dist/css/bootstrap.min.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [profileForm, setProfileForm] = useState({
    name: "",
    gmail: "",
    phoneNumber: "",
  });

  const [profileErrors, setProfileErrors] = useState({});
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/log");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5001/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.status === "Ok") {
          const userData = res.data.user;
          setUser(userData);
          setProfileForm({
            name: userData.name || "",
            gmail: userData.gmail || "",
            phoneNumber: String(userData.phoneNumber || ""),
          });
        } else {
          localStorage.removeItem("token");
          navigate("/log");
        }
      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        navigate("/log");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // --- Profile Form Handlers ---
  const handleProfileChange = (e) => {
    setProfileForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateProfileForm = () => {
    const errors = {};

    const name = String(profileForm.name).trim();
    const gmail = String(profileForm.gmail).trim();
    const phoneNumber = String(profileForm.phoneNumber).trim();

    if (!name) errors.name = "Name is required";

    if (!gmail) errors.gmail = "Email is required";
    else {
      const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
      if (!emailRegex.test(gmail))
        errors.gmail = "Email must be valid and lowercase";
    }

    if (!phoneNumber) errors.phoneNumber = "Phone number is required";
    else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phoneNumber))
        errors.phoneNumber = "Phone number must contain 10 digits";
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProfileUpdate = async () => {
    if (!validateProfileForm()) return;

    const token = localStorage.getItem("token");
    try {
      const res = await axios.put("http://localhost:5001/profile", profileForm, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.status === "Ok") {
        alert("Profile updated successfully!");
        setUser(res.data.user);
      } else {
        alert(res.data.message || "Profile update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Profile update failed");
    }
  };

  // --- Password Form Handlers ---
  const handlePasswordChange = (e) => {
    setPasswordForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validatePasswordForm = () => {
    const errors = {};
    if (!passwordForm.currentPassword)
      errors.currentPassword = "Current password is required";
    if (!passwordForm.newPassword)
      errors.newPassword = "New password is required";
    else if (passwordForm.newPassword.length < 6)
      errors.newPassword = "New password must be at least 6 characters";
    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordUpdate = async () => {
    if (!validatePasswordForm()) return;

    const token = localStorage.getItem("token");
    try {
      const res = await axios.put(
        "http://localhost:5001/change-password",
        passwordForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.status === "Ok") {
        alert(res.data.message);
        setPasswordForm({ currentPassword: "", newPassword: "" });
        setPasswordErrors({});
      } else {
        alert(res.data.message || "Password update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Password update failed");
    }
  };

  // --- Delete & Logout ---
  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    if (!window.confirm("Are you sure you want to delete your account?")) return;

    try {
      const res = await axios.delete("http://localhost:5001/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.status === "Ok") {
        alert("Profile deleted!");
        localStorage.removeItem("token");
        navigate("/log");
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/log");
  };

  if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
  if (!user) return <h2 className="text-center mt-5">No user data</h2>;

  return (
    <div className="container mt-5">
      <Nav />
      <div className="card p-4 shadow-lg border-0 rounded-4">
        <h1 className="mb-3 text-primary fw-bold">Welcome, {user.name}</h1>
        <p><strong>Email:</strong> {user.gmail}</p>
        <p><strong>User ID:</strong> {user._id}</p>

        {/* Profile Update */}
        <h3 className="mt-4 text-secondary">Update Profile</h3>
        <div className="mb-3">
          <input
            type="text"
            name="name"
            className="form-control mb-2"
            placeholder="Name"
            value={profileForm.name}
            onChange={handleProfileChange}
          />
          {profileErrors.name && <small className="text-danger">{profileErrors.name}</small>}

          <input
            type="email"
            name="gmail"
            className="form-control mb-2"
            placeholder="Email"
            value={profileForm.gmail}
            onChange={handleProfileChange}
          />
          {profileErrors.gmail && <small className="text-danger">{profileErrors.gmail}</small>}

          <input
            type="text"
            name="phoneNumber"
            className="form-control mb-2"
            placeholder="Phone Number"
            value={profileForm.phoneNumber}
            onChange={handleProfileChange}
          />
          {profileErrors.phoneNumber && (
            <small className="text-danger">{profileErrors.phoneNumber}</small>
          )}

          <button className="btn btn-primary mt-3" onClick={handleProfileUpdate}>
            Update Profile
          </button>
        </div>

        {/* Password Update */}
        <h3 className="mt-4 text-secondary">Change Password</h3>
        <div className="mb-3">
          <input
            type="password"
            name="currentPassword"
            className="form-control mb-2"
            placeholder="Current Password"
            value={passwordForm.currentPassword}
            onChange={handlePasswordChange}
          />
          {passwordErrors.currentPassword && (
            <small className="text-danger">{passwordErrors.currentPassword}</small>
          )}

          <input
            type="password"
            name="newPassword"
            className="form-control mb-2"
            placeholder="New Password"
            value={passwordForm.newPassword}
            onChange={handlePasswordChange}
          />
          {passwordErrors.newPassword && (
            <small className="text-danger">{passwordErrors.newPassword}</small>
          )}

          <button className="btn btn-warning mt-3" onClick={handlePasswordUpdate}>
            Change Password
          </button>
        </div>

        {/* Delete & Logout */}
        <div className="mt-4 d-flex justify-content-between">
          <button className="btn btn-danger me-2" onClick={handleDelete}>
            Delete Profile
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
