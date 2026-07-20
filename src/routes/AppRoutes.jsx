import react from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "../pages/signup";
import Login from "../pages/login";
import Contact from "../pages/contact";
import ForgotPassword from "../pages/forgot";
import Home from "../pages/node";

const AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/forgot" element={<ForgotPassword />} />
        </Routes>
    </Router>
  );
}

export default AppRoutes;