import React, { useState } from "react";
import "./AuthModal.css";

function AuthModal({ onLogin, onClose }) {
  const [isRegister, setIsRegister] = useState(false);
  const [userData, setUserData] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (isRegister) {
    // Verificamos si ya existe el email
    const userExists = users.find((u) => u.email === userData.email);
    if (userExists) {
      alert("This email is already registered. Please log in.");
      return;
    }

    // Guardamos nuevo usuario
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("user", JSON.stringify(userData));
    onLogin(userData);
    onClose();
  } else {
    // Login
    const existingUser = users.find(
      (u) => u.email === userData.email && u.password === userData.password
    );

    if (existingUser) {
      localStorage.setItem("user", JSON.stringify(existingUser));
      onLogin(existingUser);
      onClose();
    } else {
      alert("Invalid email or password");
    }
  }
};

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <h2>{isRegister ? "Create Account" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full name"
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={userData.email}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={userData.password}
            onChange={(e) => setUserData({ ...userData, password: e.target.value })}
            required
          />
          <button type="submit" className="auth-btn">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            className="auth-link"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>

        <button className="close-btn" onClick={onClose}>✖</button>
      </div>
    </div>
  );
}

export default AuthModal;
