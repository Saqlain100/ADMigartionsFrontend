import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/HomePage/Hero";
import ConsultationForm from "./components/ConsultationForm/ConsultationForm";
import AuthPage from "./components/AuthPage/AuthPage";
import Page from "./components/StaticPages/Page";
import StateSearch from "./components/HomePage/StateSearch";
import Contact from "./components/Contact/Contact";   // ✅ new
import About from "./components/AboutUs/AboutUs";         // ✅ optional new About page

function App() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <Router>
      <Navbar onSearchClick={() => setShowSearch(true)} />
      <Routes>
        {/* === Home Page === */}
        <Route
          path="/"
          element={<Hero showSearch={showSearch} onSearchClick={() => setShowSearch(true)} />}
        />

        {/* === Visa Dynamic Page === */}
        <Route path="/visa/:subclass" element={<Page />} />

        {/* === State Search === */}
        <Route path="/state" element={<StateSearch />} />

        {/* === Consultation & Auth === */}
        <Route path="/consultation" element={<ConsultationForm />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* === New Pages === */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
