import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Recycle, Leaf, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";
import { Notice } from "../components/UI";

function AuthFrame({ title, subtitle, children, footer }) {
  return <div className="auth-page"><Link to="/" className="auth-brand"><span className="brand-icon"><Recycle size={20}/></span> Recycle AI</Link><div className="auth-card"><div className="auth-logo"><Recycle size={23}/></div><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}<div className="auth-footer">{footer}</div></div><div className="auth-bottom"><Leaf size={14}/> Together for a greener tomorrow</div></div>;
}
export function Login() {
  const { login, loading } = useAuth(); const navigate=useNavigate(); const location=useLocation();
  const [form,setForm]=useState({email:"",password:""}); const [error,setError]=useState(""); const [show,setShow]=useState(false);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();setError("");try{const data=await login(form);const role=(data?.user?.role || data?.data?.user?.role || "").toLowerCase();navigate(role==="admin"?"/admin":location.state?.from?.pathname || "/dashboard");}catch(err){setError(getErrorMessage(err));}}
  return <AuthFrame title="Welcome Back" subtitle="Sign in to continue your recycling journey." footer={<>Don't have an account? <Link to="/register">Create Account</Link></>}>
    <form onSubmit={submit} className="auth-form"><Notice>{error}</Notice><label className="field"><span>Email Address</span><input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={change} required/></label><label className="field"><span>Password</span><div className="password-wrap"><input name="password" type={show?"text":"password"} placeholder="Enter your password" value={form.password} onChange={change} required minLength="6"/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label><div className="form-between"><label className="check-line"><input type="checkbox"/> Remember me</label><span className="muted">Secure sign in</span></div><button className="btn btn-primary btn-full" disabled={loading}>{loading?"Signing in...":"Login"}</button></form>
  </AuthFrame>;
}
export function Register() {
  const { register, loading }=useAuth(); const navigate=useNavigate();
  const [form,setForm]=useState({name:"",email:"",phone:"",password:"",password_confirmation:""});const [error,setError]=useState("");const [success,setSuccess]=useState("");
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();setError("");setSuccess("");if(form.password!==form.password_confirmation){setError("Passwords do not match.");return;}try{await register(form);setSuccess("Account created successfully. Please log in.");setTimeout(()=>navigate("/login"),1000);}catch(err){setError(getErrorMessage(err));}}
  return <AuthFrame title="Create Account" subtitle="Join us and make a positive environmental impact." footer={<>Already have an account? <Link to="/login">Login</Link></>}>
    <form onSubmit={submit} className="auth-form"><Notice>{error}</Notice><Notice type="success">{success}</Notice>
      <label className="field"><span>Full Name</span><input name="name" placeholder="Your full name" value={form.name} onChange={change} required minLength="2"/></label>
      <label className="field"><span>Email Address</span><input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={change} required/></label>
      <label className="field"><span>Phone Number</span><input name="phone" type="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={change} required/></label>
      <label className="field"><span>Password</span><input name="password" type="password" placeholder="At least 8 characters" value={form.password} onChange={change} required minLength="8"/></label>
      <label className="field"><span>Confirm Password</span><input name="password_confirmation" type="password" placeholder="Re-enter password" value={form.password_confirmation} onChange={change} required minLength="8"/></label>
      <button className="btn btn-primary btn-full" disabled={loading}>{loading?"Creating account...":"Create Account"}</button>
    </form>
  </AuthFrame>;
}
