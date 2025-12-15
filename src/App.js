// src/App.js
// 16 password      izad fgzw rnhn ogpc 
import React from "react";
import { Routes, Route } from "react-router-dom";

import './App.css';
import Home from "./Components/Home/Home";
import AddUser from "./Components/AddUser/AddUser";
import UserDetails from "./Components/UserDetails/UserDetails";
import UpdateUser from "./Components/UpdateUser/UpdateUser";
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import Profile from "./Components/Profile/Profile";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute";
import Dashboard from "./Components/Dashboard/Dashboard";
import DashboardArtisan from "./Components/Dashboard/DashboardArtisan";
import DashboardUser from "./Components/Dashboard/DashboardUser";
import ForgotPassword from "./Components/ForgotPassword/ForgotPassword";
import ResetPassword from "./Components/ResetPassword/ResetPassword";
import UserCDetails from "./Components/UserDetails/UserCDetails";
import UpdateUserC from "./Components/UpdateUser/UpdateUserC";
import { AuthProvider } from "./Components/context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mainhome" element={<Home />} />
        <Route path="/adduser" element={<AddUser />} />
        <Route path="/userdetails" element={<UserDetails />} />
        <Route path="/regi" element={<Register />} />
        <Route path="/log" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/dashboard/artisan" element={<PrivateRoute><DashboardArtisan /></PrivateRoute>} />
        <Route path="/dashboard/user" element={<PrivateRoute><DashboardUser /></PrivateRoute>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:id/:token" element={<ResetPassword />} />
        <Route path="/usercdetails" element={<UserCDetails />} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/userdetails/:id" element={<UpdateUser />} />
        <Route path="/usercdetails/:id" element={<UpdateUserC />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
