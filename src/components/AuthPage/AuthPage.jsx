import React, { useState } from "react";
import Swal from "sweetalert2";
import "./AuthPage.css";
import CONFIG from "../Config"
const BASE_URL = CONFIG.BASE_URL;

function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // === Forgot Password ===
    if (isForgotPassword) {
      Swal.fire({
        icon: "info",
        title: "Password Recovery",
        text: `A recovery email has been sent to ${formData.email}`,
        confirmButtonColor: "#ff7a18",
      });
      setIsForgotPassword(false);
      return;
    }

    // === Register Mode ===
    if (isRegister) {
      if (formData.password !== formData.confirmPassword) {
        Swal.fire({
          icon: "warning",
          title: "Passwords do not match",
          text: "Please re-enter matching passwords.",
          confirmButtonColor: "#ff7a18",
        });
        return;
      }

      try {
        const res = await fetch(`${BASE_URL}/api/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: formData.name,
            email: formData.email,
            mobile: formData.mobile,
            password: formData.password,
          }),
        });

        const data = await res.json();
        if (data.success) {
          Swal.fire({
            icon: "success",
            title: "Registration Successful 🎉",
            text: "You can now log in with your new account.",
            confirmButtonColor: "#ffcc00",
          });
          setIsRegister(false);
          setFormData({
            name: "",
            email: "",
            mobile: "",
            password: "",
            confirmPassword: "",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Registration Failed",
            text: data.message,
            confirmButtonColor: "#ff7a18",
          });
        }
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Unable to connect to the server. Please try again later.",
          confirmButtonColor: "#ff7a18",
        });
        console.error(err);
      }
      return;
    }

    // === Login Mode ===
    try {
      const res = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (data.success) {
        await Swal.fire({
          icon: "success",
          title: "Welcome Back 👋",
          text: "Login successful!",
          confirmButtonColor: "#ffcc00",
          timer: 1800,
          showConfirmButton: false,
        });
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "/"; // redirect to home/search page
      } else {
        Swal.fire({
          icon: "warning",
          title: "Login Failed",
          text: data.message,
          confirmButtonColor: "#ff7a18",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Connection Error",
        text: "Failed to connect to the server.",
        confirmButtonColor: "#ff7a18",
      });
      console.error(err);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="auth-title">
            {isForgotPassword
              ? "Forgot Password?"
              : isRegister
              ? "Create Your Account"
              : "Welcome Back"}
          </h2>

          <p className="auth-subtitle">
            {isForgotPassword
              ? "Enter your email below to receive your existing password."
              : isRegister
              ? "Join the Eibeyon community today."
              : "Login to continue your journey."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter your mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            {(isForgotPassword || !isRegister) && (
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {!isForgotPassword && !isRegister && (
              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <p
                  className="forgot-password-link"
                  onClick={() => setIsForgotPassword(true)}
                >
                  Forgot Password?
                </p>
              </div>
            )}

            {isRegister && (
              <>
                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn-auth">
              {isForgotPassword
                ? "Send Password"
                : isRegister
                ? "Register"
                : "Login"}
            </button>
          </form>

          <div className="auth-toggle mt-3">
            {isForgotPassword ? (
              <p>
                Remembered your password?{" "}
                <span onClick={() => setIsForgotPassword(false)}>
                  Back to Login
                </span>
              </p>
            ) : isRegister ? (
              <p>
                Already have an account?{" "}
                <span onClick={() => setIsRegister(false)}>Login</span>
              </p>
            ) : (
              <p>
                Don’t have an account?{" "}
                <span onClick={() => setIsRegister(true)}>Register</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthPage;
