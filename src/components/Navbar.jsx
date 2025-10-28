import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; // ✅ for modern logout confirmation
import "./Navbar.css";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userName, setUserName] = useState("");
  const timerRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Check login status when Navbar loads
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setIsLoggedIn(true);
      setUserName(user.fullName || user.name || "User");
    } else {
      setIsLoggedIn(false);
      setUserName("");
    }
  }, []);

  const handleMouseEnter = (menu) => {
    clearTimeout(timerRef.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setOpenMenu(null), 200);
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu((prev) => !prev);
  };

  const handleLogout = async () => {
    const confirm = await Swal.fire({
      title: "Log Out?",
      text: "Are you sure you want to log out?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ff7a18",
      cancelButtonColor: "#555",
      confirmButtonText: "Yes, Logout",
    });

    if (confirm.isConfirmed) {
      localStorage.removeItem("user");
      setIsLoggedIn(false);
      setShowProfileMenu(false);
      setUserName("");
      await Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: "You have been logged out successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
      navigate("/auth");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
      <div className="container-fluid">
        {/* === Brand === */}
        <Link className="navbar-brand fw-bold" to="/">
          Eibeyon
        </Link>

        {/* === Mobile Toggle === */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* === Navbar Items === */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav me-3 gap-3 align-items-center">
            <li className="nav-item d-flex align-items-center">
              <Link className="nav-link d-flex align-items-center" to="/">
                <i className="bi bi-search"></i>
              </Link>
            </li>

            {/* === Services === */}
            <li
              className="nav-item dropdown position-static"
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <a className="nav-link" href="#">
                Services ▾
              </a>
              {openMenu === "services" && (
                <div className="mega-menu">
                  <div className="row">
                    <div className="col">
                      <h6>Services</h6>
                      <a href="#">Visa Services</a>
                      <a href="#">Education (CRICOS)</a>
                      <a href="#">Employment Services</a>
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* === Visas === */}
            <li
              className="nav-item dropdown position-static"
              onMouseEnter={() => handleMouseEnter("visas")}
              onMouseLeave={handleMouseLeave}
            >
              <a className="nav-link" href="#">
                Visas ▾
              </a>
              {openMenu === "visas" && (
                <div className="mega-menu">
                  <div className="row">
                    <div className="col">
                      <h6>Working & Skills Visas</h6>
                      <Link to="/visa/189">Skilled Independent (189)</Link>
                      <Link to="/visa/190">Skilled Nominated (190)</Link>
                      <Link to="/visa/491">Skilled Regional (491)</Link>
                      <Link to="/visa/485">Graduate (485)</Link>
                      <Link to="/visa/186">Employer Nomination (186)</Link>
                      <Link to="/visa/494">Employer Regional (494)</Link>
                    </div>

                    <div className="col">
                      <h6>Student & Training Visas</h6>
                      <Link to="/visa/500">Student (500)</Link>
                      <Link to="/visa/407">Training (407)</Link>

                      <h6 className="mt-3">Visitor & Tourist Visas</h6>
                      <Link to="/visa/600">Visitor (600)</Link>
                      <Link to="/visa/601">ETA (601)</Link>
                      <Link to="/visa/651">eVisitor (651)</Link>
                      <Link to="/visa/417">Working Holiday (417)</Link>
                      <Link to="/visa/462">Work & Holiday (462)</Link>
                    </div>

                    <div className="col">
                      <h6>Family & Partner Visas</h6>
                      <Link to="/visa/820-801">Partner (820/801)</Link>
                      <Link to="/visa/309-100">Partner (309/100)</Link>
                      <Link to="/visa/300">Prospective Marriage (300)</Link>
                      <Link to="/visa/461">NZ Citizen Family (461)</Link>
                    </div>

                    <div className="col">
                      <h6>Citizenship & Other</h6>
                      <Link to="/visa/citizenship">Australian Citizenship</Link>
                      <Link to="/visa/155">Resident Return (155)</Link>
                      <Link to="/visa/157">Resident Return (157)</Link>
                      <Link to="/visa/bv">Bridging Visas (BVs)</Link>

                      <h6 className="mt-3">Appeals & Review</h6>
                      <Link to="/visa/aat">AAT – Merits Review</Link>
                      <Link to="/visa/noicc">NOICC</Link>
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* === Other static links === */}
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About Us
              </Link>
            </li>
          </ul>

          {/* === CTA === */}
          <Link className="btn-nav ms-2" to="/consultation">
            Book A Consultation
          </Link>

          {/* === User Section === */}
          <div className="user-section ms-3 position-relative">
            {isLoggedIn ? (
              <div className="profile-container" onClick={toggleProfileMenu}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="User"
                  className="profile-avatar"
                />
                <span className="ms-2 fw-semibold text-light">
                  {userName.split(" ")[0]}
                </span>
                {showProfileMenu && (
                  <div className="profile-dropdown">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLogout();
                      }}
                    >
                      Logout
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <button className="btn-login" onClick={() => navigate("/auth")}>
                  Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
