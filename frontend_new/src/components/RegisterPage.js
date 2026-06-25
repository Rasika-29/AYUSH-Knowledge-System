import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const user = { fullName, email, password, role };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful!");
    navigate("/");
  };

  return (
    <div className="auth-container register-bg">

      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">
          Join the AYUSH Intelligence System
        </p>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Create Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* NEW Role Dropdown */}
          <select
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="role-select"
          >
            <option value="">Select Role</option>
            <option value="student">Student</option>
            <option value="researcher">Researcher</option>
          </select>

          <button type="submit">Create Account</button>
        </form>

        <p>
          Already registered? <Link to="/">Login Here</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;