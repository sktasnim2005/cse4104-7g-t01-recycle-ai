import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Recycle, LayoutDashboard, UserRound, ScanLine, Building2, ClipboardList, MapPinned, History, Users, Settings, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const userLinks = [
  ["/dashboard","Dashboard",LayoutDashboard],["/classify","Waste Classification",ScanLine],
  ["/facilities","Recycling Facilities",Building2],["/collection-request","Collection Request",ClipboardList],
  ["/tracking","My Requests",MapPinned],["/activity","Activity & Eco-Points",History],["/profile","Profile",UserRound]
];
const adminLinks = [
  ["/admin","Dashboard",LayoutDashboard],["/admin/users","User Management",Users],
  ["/admin/facilities","Facility Management",Building2],["/admin/requests","Requests & Activities",ClipboardList]
];

export default function AppLayout({ children, admin = false }) {
  const [open,setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = admin ? adminLinks : userLinks;
  async function signOut(){ await logout(); navigate("/"); }
  return <div className={`app-shell ${admin ? "admin-shell" : ""}`}>
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <Link to={admin ? "/admin" : "/dashboard"} className="brand"><span className="brand-icon"><Recycle size={19}/></span> Recycle AI</Link>
      <div className="side-caption">{admin ? "ADMINISTRATION" : "MENU"}</div>
      <nav className="side-links">{links.map(([to,label,Icon])=><NavLink end to={to} key={to} onClick={()=>setOpen(false)}><Icon size={17}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="user-mini"><div className="avatar">{(user?.name || user?.full_name || "U").charAt(0).toUpperCase()}</div><div><b>{user?.name || user?.full_name || "User"}</b><small>{admin ? "Administrator" : "Member"}</small></div></div>
        <button className="logout-link" onClick={signOut}><LogOut size={16}/> Logout</button>
      </div>
    </aside>
    {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={()=>setOpen(false)}/>}
    <main className="main-area">
      <div className="mobile-top"><button onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><Link to="/" className="brand"><span className="brand-icon"><Recycle size={17}/></span> Recycle AI</Link></div>
      <div className="topbar"><span>{admin ? "Administrator Panel" : "Your recycling workspace"}</span><span className="top-user">Welcome, {user?.name || user?.full_name || "User"}</span></div>
      <div className="page-content">{children}</div>
    </main>
  </div>;
}
