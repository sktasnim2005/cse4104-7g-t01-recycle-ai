import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, Recycle, ScanLine, Building2, ClipboardList, Award, Users, MapPin, Plus, UploadCloud, Camera, Search, Pencil, Trash2, Check, X, ArrowRight, Sparkles } from "lucide-react";
import AppLayout from "../components/AppLayout";
import { PageHeading, StatCard, Notice, Loading, EmptyState, Field } from "../components/UI";
import api, { ENDPOINTS, getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

function useRemote(path, fallback = null) {
  const [data,setData]=useState(fallback);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
  const [reload,setReload]=useState(0);
  useEffect(()=>{let active=true;setLoading(true);api.get(path).then(r=>{if(active)setData(r.data?.data ?? r.data);}).catch(e=>{if(active)setError(getErrorMessage(e));}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[path,reload]);
  return {data,loading,error,refresh:()=>setReload(v=>v+1),setData};
}
const arr = value => Array.isArray(value) ? value : (value?.data && Array.isArray(value.data) ? value.data : []);
const money = n => n == null ? "—" : n;
function Panel({title,children,action}){return <section className="panel"><div className="panel-head"><h3>{title}</h3>{action}</div>{children}</section>}
function DataTable({columns,rows,empty="No records found."}){return rows.length?<div className="table-scroll"><table><thead><tr>{columns.map(c=><th key={c.key}>{c.label}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={row.id ?? i}>{columns.map(c=><td key={c.key}>{c.render?c.render(row):row[c.key] ?? "—"}</td>)}</tr>)}</tbody></table></div>:<EmptyState title={empty}/>}
function Status({value}){let s=String(value||"Pending").toLowerCase();return <span className={`status status-${s.replaceAll(" ","-")}`}>{value||"Pending"}</span>}

export function Dashboard(){
 const {data,loading,error}=useRemote(ENDPOINTS.dashboard,{});
 const stats=data?.stats||data?.summary||{};
 return <AppLayout><PageHeading title={`Welcome back, ${data?.user?.name || "there"}!`} subtitle="Here's an overview of your recycling activity."/>
  {error&&<Notice>Could not load dashboard data: {error}</Notice>}{loading?<Loading/>:<>
  <div className="stats-grid"><StatCard label="Items Classified" value={stats.items_classified ?? stats.classified_count} icon={ScanLine}/><StatCard label="Collection Requests" value={stats.collection_requests ?? stats.requests_count} icon={ClipboardList} tone="blue"/><StatCard label="Eco Points" value={stats.eco_points ?? stats.points} icon={Award} tone="yellow"/><StatCard label="Recycled Items" value={stats.recycled_items} icon={Recycle} tone="purple"/></div>
  <div className="two-col"><Panel title="Recent Classifications"><DataTable columns={[{key:"material",label:"Material"},{key:"confidence",label:"Confidence"},{key:"created_at",label:"Date"}]} rows={arr(data?.recent_classifications)}/></Panel><Panel title="Recent Collection Requests"><DataTable columns={[{key:"waste_type",label:"Waste Type"},{key:"request_date",label:"Date"},{key:"status",label:"Status",render:r=><Status value={r.status}/>}]} rows={arr(data?.recent_requests)}/></Panel></div>
  <div className="quick-actions"><a href="/classify"><ScanLine/> Classify Waste <ArrowRight size={15}/></a><a href="/collection-request"><ClipboardList/> Request Collection <ArrowRight size={15}/></a><a href="/facilities"><Building2/> Find Facilities <ArrowRight size={15}/></a></div></>}
 </AppLayout>;
}

export function Profile(){
 const {data,loading,error,refresh}=useRemote(ENDPOINTS.profile,{});const {user,setUser}=useAuth();const [form,setForm]=useState({name:"",email:"",phone:""});const [message,setMessage]=useState("");const [problem,setProblem]=useState("");
 useEffect(()=>{const d=data?.user||data||user||{};setForm({name:d.name||d.full_name||"",email:d.email||"",phone:d.phone||""});},[data,user]);
 async function save(e){e.preventDefault();setMessage("");setProblem("");try{const r=await api.put(ENDPOINTS.profile,form);const u=r.data?.user||r.data?.data||r.data;setUser(u);localStorage.setItem("recycle_ai_user",JSON.stringify(u));setMessage("Profile updated successfully.");refresh();}catch(e){setProblem(getErrorMessage(e));}}
 return <AppLayout><PageHeading title="My Profile" subtitle="Manage your personal information and account details."/>
 {loading?<Loading/>:<div className="profile-grid"><div className="profile-card"><div className="profile-avatar">{(form.name||"U")[0].toUpperCase()}</div><h3>{form.name||"Your Name"}</h3><p>{form.email}</p><span className="member-pill">Recycle AI Member</span></div><Panel title="Edit Profile"><Notice type="success">{message}</Notice><Notice>{problem||error}</Notice><form className="form-grid" onSubmit={save}><Field label="Full Name"><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></Field><Field label="Email Address"><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></Field><Field label="Phone Number"><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></Field><div><button className="btn btn-primary">Save Changes</button></div></form></Panel></div>}</AppLayout>;
}

export function WasteClassification(){
 const [file,setFile]=useState(null);const [preview,setPreview]=useState("");const [loading,setLoading]=useState(false);const [error,setError]=useState("");
 const navigate=useNavigate();
 function choose(f){if(!f)return;if(!f.type.startsWith("image/")){setError("Please select an image file.");return;}setFile(f);setPreview(URL.createObjectURL(f));setError("");}
 async function submit(e){e.preventDefault();if(!file){setError("Please upload a waste image first.");return;}setLoading(true);setError("");try{const body=new FormData();body.append("image",file);const {data}=await api.post(ENDPOINTS.classify,body,{headers:{"Content-Type":"multipart/form-data"}});sessionStorage.setItem("recycle_ai_classification",JSON.stringify(data?.data||data));navigate("/classification-result");}catch(e){setError(getErrorMessage(e));}finally{setLoading(false);}}
 return <AppLayout><PageHeading title="Identify Your Waste" subtitle="Upload a clear image and let AI help identify the waste material."/><div className="classify-wrap"><form onSubmit={submit} className="upload-panel"><div className="upload-title"><ScanLine/><div><h3>Upload Waste Image</h3><p>Supported formats: JPG, PNG, WEBP</p></div></div><label className="drop-zone"><input type="file" accept="image/*" onChange={e=>choose(e.target.files?.[0])}/>{preview?<img src={preview} alt="Selected waste"/>:<><UploadCloud size={42}/><b>Drag and drop your image here</b><span>or click to browse files</span><small>Maximum file size depends on server configuration</small></>}</label>{error&&<Notice>{error}</Notice>}<button className="btn btn-primary btn-full" disabled={loading}>{loading?"Analyzing image...":"Classify Waste"}</button></form></div></AppLayout>;
}

export function ClassificationResult(){
 let result={};try{result=JSON.parse(sessionStorage.getItem("recycle_ai_classification")||"{}");}catch{}
 const material=result.material||result.classification||result.label||"Classification result";const confidence=result.confidence;
 return <AppLayout><PageHeading title="Classification Result" subtitle="Review the AI prediction and recommended next steps."/><div className="result-card"><div className="result-image"><div className="result-placeholder"><Recycle size={52}/><span>AI Analysis</span></div></div><div className="result-content"><span className="eyebrow">PREDICTED CATEGORY</span><h2>{material}</h2>{confidence!=null&&<><div className="confidence-row"><span>Confidence</span><b>{typeof confidence==="number"&&confidence<=1?`${Math.round(confidence*100)}%`:confidence}</b></div><div className="progress"><span style={{width:`${Math.min(100,Math.max(0,Number(confidence)<=1?Number(confidence)*100:Number(confidence)||0))}%`}}/></div></>}<h3><Sparkles size={17}/> Recycling Recommendation</h3><p>{result.recommendation||result.advice||"Check whether this material is accepted by a nearby recycling facility. Keep recyclable materials clean and separate them from general waste."}</p><div className="hero-actions"><a className="btn btn-primary" href="/facilities">Find Facilities</a><a className="btn btn-outline" href="/classify">Classify Another</a></div></div></div></AppLayout>;
}

export function Facilities(){
 const {data,loading,error}=useRemote(ENDPOINTS.facilities,[]);const [search,setSearch]=useState("");
 const list=arr(data).filter(x=>`${x.name||""} ${x.address||""} ${x.materials_accepted||""}`.toLowerCase().includes(search.toLowerCase()));
 return <AppLayout><PageHeading title="Recycling Facilities" subtitle="Find nearby facilities and discover where you can recycle."/><div className="toolbar"><div className="search-box"><Search size={17}/><input placeholder="Search facilities..." value={search} onChange={e=>setSearch(e.target.value)}/></div></div>{error&&<Notice>Unable to load facilities: {error}</Notice>}{loading?<Loading/>:<div className="facility-grid">{list.map((f,i)=><article className="facility-card" key={f.id||i}><div className="facility-symbol"><Building2/></div><h3>{f.name||f.facility_name}</h3><p><MapPin size={14}/>{f.address||f.location||"Address not provided"}</p><div className="facility-meta"><span>{f.materials_accepted||f.waste_types||"Accepted materials not listed"}</span></div>{f.phone&&<small>Phone: {f.phone}</small>}{f.contact_number&&<small>Phone: {f.contact_number}</small>}</article>)}</div>}{!loading&&!list.length&&<EmptyState title="No facilities found" text="Try another search or check back when facilities are added."/ >}</AppLayout>;
}

export function CollectionRequest(){
 const [form,setForm]=useState({waste_type:"Plastic",quantity:"",address:"",preferred_date:"",phone:"",notes:""});const [error,setError]=useState("");const [success,setSuccess]=useState("");const [loading,setLoading]=useState(false);
 async function submit(e){e.preventDefault();setError("");setSuccess("");setLoading(true);try{await api.post(ENDPOINTS.collectionRequests,form);setSuccess("Your collection request has been submitted.");setForm({waste_type:"Plastic",quantity:"",address:"",preferred_date:"",phone:"",notes:""});}catch(e){setError(getErrorMessage(e));}finally{setLoading(false);}}
 return <AppLayout><PageHeading title="Submit Collection Request" subtitle="Tell us what you need collected and choose a preferred pickup date."/><div className="form-panel"><Notice>{error}</Notice><Notice type="success">{success}</Notice><form onSubmit={submit} className="form-grid"><Field label="Waste Category"><select value={form.waste_type} onChange={e=>setForm({...form,waste_type:e.target.value})}><option>Plastic</option><option>Paper</option><option>Glass</option><option>Metal</option><option>Electronic Waste</option><option>Organic</option><option>Other</option></select></Field><Field label="Estimated Quantity"><input placeholder="e.g. 3 bags or 5 kg" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} required/></Field><Field label="Pickup Address"><input placeholder="Enter your full address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required/></Field><Field label="Contact Phone"><input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/></Field><Field label="Preferred Pickup Date"><input type="date" min={new Date().toISOString().slice(0,10)} value={form.preferred_date} onChange={e=>setForm({...form,preferred_date:e.target.value})} required/></Field><Field label="Additional Notes"><textarea rows="3" placeholder="Any additional information..." value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></Field><div className="form-submit"><button className="btn btn-primary" disabled={loading}>{loading?"Submitting...":"Submit Request"}</button></div></form></div></AppLayout>;
}

export function RequestTracking(){
 const {data,loading,error}=useRemote(ENDPOINTS.collectionRequests,[]);const rows=arr(data?.requests||data);
 return <AppLayout><PageHeading title="My Collection Requests" subtitle="Track the status of your submitted collection requests."/><Panel title="Request History">{error&&<Notice>{error}</Notice>}{loading?<Loading/>:<DataTable columns={[{key:"id",label:"Request ID"},{key:"waste_type",label:"Waste Type"},{key:"quantity",label:"Quantity"},{key:"preferred_date",label:"Pickup Date"},{key:"status",label:"Status",render:r=><Status value={r.status}/>}]} rows={rows}/>}</Panel></AppLayout>;
}

export function ActivityHistory(){
 const {data,loading,error}=useRemote(ENDPOINTS.activities,{});const stats=data?.stats||{};
 return <AppLayout><PageHeading title="Activity History & Eco-Points" subtitle="Your environmental contribution at a glance."/><div className="stats-grid"><StatCard label="Total Eco-Points" value={stats.eco_points??data?.eco_points} icon={Award}/><StatCard label="Items Classified" value={stats.items_classified??data?.items_classified} icon={ScanLine} tone="blue"/><StatCard label="Successful Collections" value={stats.successful_collections??data?.successful_collections} icon={Recycle} tone="purple"/></div><div className="two-col"><Panel title="Classification History">{error&&<Notice>{error}</Notice>}{loading?<Loading/>:<DataTable columns={[{key:"material",label:"Material"},{key:"confidence",label:"Confidence"},{key:"created_at",label:"Date"}]} rows={arr(data?.classifications)}/>}</Panel><Panel title="Recent Transactions"><DataTable columns={[{key:"description",label:"Activity"},{key:"points",label:"Points"},{key:"created_at",label:"Date"}]} rows={arr(data?.transactions)}/></Panel></div></AppLayout>;
}

export function AdminDashboard(){
 const {data,loading,error}=useRemote(ENDPOINTS.adminDashboard,{});
 const s=data?.stats||data?.summary||{};
 return <AppLayout admin><PageHeading title="Admin Dashboard" subtitle="Monitor platform activity and manage recycling operations."/>
 {error&&<Notice>{error}</Notice>}{loading?<Loading/>:<><div className="stats-grid"><StatCard label="Total Users" value={s.total_users} icon={Users}/><StatCard label="Total Facilities" value={s.total_facilities} icon={Building2} tone="blue"/><StatCard label="Collection Requests" value={s.total_requests} icon={ClipboardList} tone="yellow"/><StatCard label="Pending Requests" value={s.pending_requests} icon={ClipboardList} tone="purple"/></div><Panel title="Recent Activity"><DataTable columns={[{key:"description",label:"Activity"},{key:"user_name",label:"User"},{key:"created_at",label:"Date"},{key:"status",label:"Status",render:r=><Status value={r.status}/>}]} rows={arr(data?.recent_activities)}/></Panel></>}</AppLayout>;
}

function AdminTablePage({title,subtitle,path,columns,createLabel,createFields=[]}){
 const {data,loading,error,refresh}=useRemote(path,[]);const [show,setShow]=useState(false);const [form,setForm]=useState({});const [message,setMessage]=useState("");const [problem,setProblem]=useState("");
 const rows=arr(data?.users||data?.facilities||data?.requests||data);
 async function create(e){e.preventDefault();setProblem("");setMessage("");try{await api.post(path,form);setMessage("Record created successfully.");setShow(false);setForm({});refresh();}catch(e){setProblem(getErrorMessage(e));}}
 async function remove(row){if(!window.confirm("Are you sure you want to delete this record?"))return;try{await api.delete(`${path}/${row.id}`);refresh();}catch(e){setProblem(getErrorMessage(e));}}
 return <AppLayout admin><PageHeading title={title} subtitle={subtitle} action={<button className="btn btn-primary" onClick={()=>setShow(!show)}><Plus size={16}/>{createLabel}</button>}/><Notice type="success">{message}</Notice><Notice>{problem||error}</Notice>{show&&<div className="form-panel compact"><div className="panel-head"><h3>{createLabel}</h3><button className="icon-button" onClick={()=>setShow(false)}><X/></button></div><form className="form-grid" onSubmit={create}>{createFields.map(f=><Field label={f.label} key={f.name}><input required={f.required!==false} type={f.type||"text"} value={form[f.name]||""} onChange={e=>setForm({...form,[f.name]:e.target.value})}/></Field>)}<div className="form-submit"><button className="btn btn-primary">Save</button></div></form></div>}<Panel title={title}>{loading?<Loading/>:<DataTable columns={[...columns,{key:"actions",label:"Actions",render:r=><button className="table-action danger" onClick={()=>remove(r)}><Trash2 size={14}/> Delete</button>}]} rows={rows}/>}</Panel></AppLayout>;
}
export function UserManagement(){return <AdminTablePage title="User Management" subtitle="View and manage registered platform users." path={ENDPOINTS.users} createLabel="Add User" createFields={[{name:"name",label:"Full Name"},{name:"email",label:"Email",type:"email"},{name:"phone",label:"Phone"}]} columns={[{key:"name",label:"Name"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"role",label:"Role"},{key:"status",label:"Status",render:r=><Status value={r.status}/>} ]}/>;}
export function FacilityManagement(){return <AdminTablePage title="Facility Management" subtitle="Add and maintain recycling facility information." path={ENDPOINTS.adminFacilities} createLabel="Add Facility" createFields={[{name:"name",label:"Facility Name"},{name:"address",label:"Address"},{name:"phone",label:"Contact Number"}]} columns={[{key:"name",label:"Facility Name"},{key:"address",label:"Address"},{key:"phone",label:"Contact"},{key:"status",label:"Status",render:r=><Status value={r.status}/>} ]}/>;}
export function RequestManagement(){return <AdminTablePage title="Collection Requests & Activities" subtitle="Review collection requests and manage their progress." path={ENDPOINTS.adminRequests} createLabel="Add Request" createFields={[{name:"waste_type",label:"Waste Type"},{name:"address",label:"Address"},{name:"preferred_date",label:"Pickup Date",type:"date"}]} columns={[{key:"id",label:"Request ID"},{key:"user_name",label:"User"},{key:"waste_type",label:"Waste Type"},{key:"preferred_date",label:"Pickup Date"},{key:"status",label:"Status",render:r=><Status value={r.status}/>} ]}/>;}
