import React from "react";
import { Link } from "react-router-dom";
import { Recycle } from "lucide-react";
export default function PublicNavbar() {
  return <header className="public-nav">
    <Link to="/" className="brand"><span className="brand-icon"><Recycle size={19}/></span> Recycle AI</Link>
    <nav><a href="#features">Features</a><a href="#about">About</a><Link to="/login">Login</Link><Link className="btn btn-primary nav-cta" to="/register">Get Started</Link></nav>
  </header>;
}
