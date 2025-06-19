import "./App.css";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import AppFeatures from "./pages/AppFeatures";
import Home from "./pages/Home";
import JoinUs from "./pages/JoinUs";
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/apps" element={<AppFeatures />} />
      </Routes>
    </Router>
  );
}

export default App;
