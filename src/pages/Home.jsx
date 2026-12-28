import { Link } from "react-router-dom";
import { Recycle, Leaf, ScanLine, Truck, ArrowRight, Sprout, ShieldCheck } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar";

export default function Home() {
  return <div className="public-page"><PublicNavbar/>
    <section className="hero wrap">
      <div className="hero-copy"><span className="eyebrow"><Leaf size={14}/> SMART WASTE MANAGEMENT</span>
        <h1>Recycle Smarter.<br/><em>Build a Greener Future.</em></h1>
        <p>Upload a photo of your waste, let AI identify the material, and discover the best way to recycle it. Small actions make a cleaner planet.</p>
        <div className="hero-actions"><Link to="/register" className="btn btn-primary">Get Started <ArrowRight size={16}/></Link><a href="#about" className="btn btn-outline">Learn More</a></div>
        <div className="hero-note"><ShieldCheck size={16}/> Make every item count. Start recycling today.</div>
      </div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="recycle-illustration"><Recycle size={104} strokeWidth={1.5}/></div><span className="float-leaf leaf-a"><Leaf/></span><span className="float-leaf leaf-b"><Sprout/></span></div>
    </section>
    <section className="feature-strip wrap" id="features">
      <article><div className="feature-icon"><ScanLine/></div><h3>AI Waste Classification</h3><p>Identify waste materials with an AI-powered image classification experience.</p></article>
      <article><div className="feature-icon"><Recycle/></div><h3>Smart Recycling</h3><p>Get practical recommendations to recycle and dispose of materials responsibly.</p></article>
      <article><div className="feature-icon"><Truck/></div><h3>Easy Collection</h3><p>Find recycling facilities and submit collection requests in one place.</p></article>
    </section>
    <section className="about-band" id="about"><div className="wrap about-inner"><div><span className="eyebrow">ABOUT RECYCLE AI</span><h2>A cleaner community starts with you.</h2><p>Recycle AI brings waste classification, recycling guidance, facilities and collection requests together in one platform.</p></div><Link to="/register" className="btn btn-primary">Join the movement <ArrowRight size={16}/></Link></div></section>
    <footer className="public-footer"><Link to="/" className="brand"><span className="brand-icon"><Recycle size={17}/></span> Recycle AI</Link><span>© {new Date().getFullYear()} Recycle AI. Building a greener future.</span></footer>
  </div>;
}
