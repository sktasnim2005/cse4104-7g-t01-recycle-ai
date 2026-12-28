import React from "react";
import { LoaderCircle, AlertCircle, CheckCircle2, Leaf } from "lucide-react";
export function PageHeading({ title, subtitle, action }) {
  return <div className="page-heading"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>;
}
export function StatCard({ label, value, icon: Icon = Leaf, tone = "green", hint }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div><span>{label}</span><strong>{value ?? "—"}</strong>{hint && <small>{hint}</small>}</div></div>;
}
export function Notice({ type="error", children, onClose }) {
  if (!children) return null;
  const Icon = type === "success" ? CheckCircle2 : AlertCircle;
  return <div className={`notice ${type}`}><Icon size={17}/><span>{children}</span>{onClose && <button onClick={onClose}>×</button>}</div>;
}
export function Loading({ label="Loading..." }) { return <div className="loading"><LoaderCircle className="spin" size={20}/>{label}</div>; }
export function EmptyState({ title="No data available", text="When information is available from the server, it will appear here." }) {
  return <div className="empty-state"><Leaf size={25}/><b>{title}</b><span>{text}</span></div>;
}
export function Field({ label, children, hint }) { return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>; }
