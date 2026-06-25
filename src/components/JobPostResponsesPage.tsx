
















// import { useState, useMemo } from "react";
// import {
//   Search, Download, Share2, Copy, ExternalLink, ChevronDown,
//   Eye, Users, TrendingUp, Clock, XCircle, Mail,
//   Phone, MapPin, GraduationCap, Award, Briefcase, ChevronRight,
//   BarChart2, Sparkles, Calendar, IndianRupee, Building2, Link2,
//   MessageSquare, Send, FileText, RefreshCw, X,
//   Check, AlertTriangle, Plus,
// } from "lucide-react";

// // ─── Types (exported for use in other files) ────────────────────────────
// export type JobStatus = "Live" | "Expired" | "Draft";
// export type ApplicantStatus = "New" | "Reviewed" | "Shortlisted" | "Rejected" | "Offer made";
// type Tab = "applications" | "analytics" | "share";

// export interface JobPost {
//   id: string;
//   title: string;
//   industry: string;
//   function: string;
//   location: string;
//   batch: string;
//   ctc: string;
//   status: JobStatus;
//   createdAt: string;
//   deadline: string;
//   visits: number;
//   applications: number;
//   shortlisted: number;
// }

// interface Applicant {
//   id: string;
//   name: string;
//   college: string;
//   branch: string;
//   cgpa: number;
//   email: string;
//   phone: string;
//   location: string;
//   status: ApplicantStatus;
//   appliedAt: string;
//   avatarColor: string;
// }

// // ─── Mock Data ────────────────────────────────────────────────────────
// const INITIAL_POSTS: JobPost[] = [
//   {
//     id: "1", title: "Software Developer", industry: "Information Technology",
//     function: "Software Engineering", location: "Bengaluru", batch: "2027",
//     ctc: "Rs 5-6 LPA", status: "Live", createdAt: "18 Jun 2026", deadline: "25 Jul 2026",
//     visits: 248, applications: 34, shortlisted: 8,
//   },
//   {
//     id: "2", title: "Software Developer", industry: "Information Technology",
//     function: "Software Engineering", location: "Bengaluru", batch: "2027",
//     ctc: "Rs 5-6 LPA", status: "Expired", createdAt: "18 Jun 2026", deadline: "25 May 2026",
//     visits: 156, applications: 22, shortlisted: 5,
//   },
//   {
//     id: "3", title: "Test Software Engineer", industry: "Information Technology",
//     function: "Quality Assurance", location: "Bengaluru", batch: "2027",
//     ctc: "Rs 4-5 LPA", status: "Live", createdAt: "12 Jun 2026", deadline: "30 Jul 2026",
//     visits: 89, applications: 12, shortlisted: 3,
//   },
// ];

// const MOCK_APPLICANTS: Applicant[] = [
//   { id: "a1", name: "Aarav Sharma", college: "IIT Bombay", branch: "Computer Science", cgpa: 9.2, email: "aarav.s@iitb.ac.in", phone: "+91 98765 43210", location: "Mumbai", status: "Shortlisted", appliedAt: "2 hrs ago", avatarColor: "#6366f1" },
//   { id: "a2", name: "Priya Patel", college: "NIT Surathkal", branch: "Information Tech", cgpa: 8.7, email: "priya.p@nitk.edu.in", phone: "+91 98123 45678", location: "Surat", status: "Reviewed", avatarColor: "#9333ea", appliedAt: "5 hrs ago" },
//   { id: "a3", name: "Rohan Verma", college: "BITS Pilani", branch: "Electronics", cgpa: 8.9, email: "rohan.v@bits.ac.in", phone: "+91 99887 76543", location: "Pilani", status: "New", appliedAt: "1 day ago", avatarColor: "#10b981" },
//   { id: "a4", name: "Sneha Iyer", college: "VIT Vellore", branch: "Computer Science", cgpa: 9.0, email: "sneha.i@vit.ac.in", phone: "+91 95432 10987", location: "Chennai", status: "Offer made", appliedAt: "2 days ago", avatarColor: "#f59e0b" },
//   { id: "a5", name: "Karan Mehta", college: "DTU Delhi", branch: "Software Engineering", cgpa: 8.5, email: "karan.m@dtu.ac.in", phone: "+91 97654 32109", location: "Delhi", status: "Rejected", appliedAt: "3 days ago", avatarColor: "#ef4444" },
//   { id: "a6", name: "Ananya Reddy", college: "IIIT Hyderabad", branch: "Computer Science", cgpa: 9.4, email: "ananya.r@iiit.ac.in", phone: "+91 96543 21098", location: "Hyderabad", status: "Shortlisted", appliedAt: "3 days ago", avatarColor: "#3b82f6" },
// ];

// const STATUS_STYLES: Record<ApplicantStatus, { bg: string; text: string; dot: string }> = {
//   "New":         { bg: "bg-blue-50",    text: "text-blue-700",    dot: "bg-blue-500" },
//   "Reviewed":    { bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-500" },
//   "Shortlisted": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
//   "Rejected":    { bg: "bg-rose-50",    text: "text-rose-700",    dot: "bg-rose-500" },
//   "Offer made":  { bg: "bg-blue-50",  text: "text-blue-700",  dot: "bg-blue-500" },
// };

// // ─── Preview Modal ────────────────────────────────────────────────────
// function PreviewModal({ post, onClose }: { post: JobPost; onClose: () => void }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
//       <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "88vh" }} onClick={e => e.stopPropagation()}>
//         <div className="px-6 pt-5 pb-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a,#6366f1)" }}>
//           <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
//             <X size={14} className="text-white" />
//           </button>
//           <div className="flex items-center gap-3 mb-3">
//             <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
//               <Briefcase size={22} className="text-white" />
//             </div>
//             <div>
//               <div className="text-white font-bold text-lg">{post.title}</div>
//               <div className="text-white/60 text-xs">{post.industry} - {post.location}</div>
//             </div>
//           </div>
//           <div className="flex gap-2 flex-wrap">
//             <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{post.status}</span>
//             <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{post.batch} Batch</span>
//             <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {post.deadline}</span>
//           </div>
//         </div>
//         <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
//           <div className="grid grid-cols-2 gap-3">
//             {[
//               { label: "CTC / Stipend", value: post.ctc, icon: <IndianRupee size={13} className="text-emerald-500" /> },
//               { label: "Function", value: post.function, icon: <Briefcase size={13} className="text-blue-500" /> },
//               { label: "Location", value: post.location, icon: <MapPin size={13} className="text-rose-500" /> },
//               { label: "Created", value: post.createdAt, icon: <Calendar size={13} className="text-amber-500" /> },
//             ].map(({ label, value, icon }) => (
//               <div key={label} className="rounded-xl border border-slate-200 p-3 bg-slate-50">
//                 <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{icon}{label}</div>
//                 <div className="text-sm font-bold text-slate-800">{value}</div>
//               </div>
//             ))}
//           </div>
//           <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
//             <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">How candidates will see this post</div>
//             <p className="text-sm text-slate-700 leading-relaxed">
//               We are hiring a <strong>{post.title}</strong> to join our team in {post.location}. This is a {post.function} role in the {post.industry} industry open to {post.batch} batch graduates.
//               CTC offered: <strong>{post.ctc}</strong>. Apply before <strong>{post.deadline}</strong>.
//             </p>
//           </div>
//           <div className="rounded-xl border border-blue-200 p-4 bg-blue-50">
//             <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">Application Link</div>
//             <div className="font-mono text-xs text-blue-800 bg-white rounded-lg px-3 py-2 border border-blue-200 truncate">
//               https://tpobridge.com/jobs/company/{post.title.toLowerCase().replace(/\s+/g, "-")}
//             </div>
//           </div>
//         </div>
//         <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
//           <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition"
//             style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>Close Preview</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Reactivate Modal ────────────────────────────────────────────────
// function ReactivateModal({ post, onClose, onConfirm }: { post: JobPost; onClose: () => void; onConfirm: (deadline: string) => void }) {
//   const [deadline, setDeadline] = useState("");
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
//       <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
//         <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-100">
//               <RefreshCw size={16} className="text-emerald-600" />
//             </div>
//             <div>
//               <h2 className="text-sm font-bold text-slate-900">Reactivate Job Post</h2>
//               <p className="text-xs text-slate-400">{post.title}</p>
//             </div>
//           </div>
//           <button onClick={onClose} className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"><X size={13} className="text-slate-500" /></button>
//         </div>
//         <div className="px-6 py-5 space-y-4">
//           <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
//             <AlertTriangle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
//             <p className="text-xs text-amber-700">This post expired on <strong>{post.deadline}</strong>. Set a new deadline to make it live again.</p>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">New Deadline <span className="text-red-400">*</span></label>
//             <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" />
//           </div>
//         </div>
//         <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
//           <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
//           <button onClick={() => deadline && onConfirm(deadline)}
//             disabled={!deadline}
//             className="px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-md hover:opacity-90 transition disabled:opacity-40"
//             style={{ background: "linear-gradient(135deg,#10b981,#2563eb)" }}>
//             <RefreshCw size={13} className="inline mr-1.5" /> Reactivate
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Applicant Detail Modal ───────────────────────────────────────────
// function ApplicantModal({ applicant, onClose, onStatusChange }: {
//   applicant: Applicant;
//   onClose: () => void;
//   onStatusChange: (id: string, status: ApplicantStatus) => void;
// }) {
//   const s = STATUS_STYLES[applicant.status];
//   const initials = applicant.name.split(" ").map(n => n[0]).slice(0, 2).join("");
//   const statuses: ApplicantStatus[] = ["New", "Reviewed", "Shortlisted", "Rejected", "Offer made"];
//   const [copied, setCopied] = useState<"email" | "phone" | null>(null);

//   const copyText = (text: string, type: "email" | "phone") => {
//     navigator.clipboard?.writeText(text);
//     setCopied(type);
//     setTimeout(() => setCopied(null), 2000);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
//       <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "88vh" }} onClick={e => e.stopPropagation()}>
//         {/* Header */}
//         <div className="px-6 pt-5 pb-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a,#6366f1)" }}>
//           <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
//             <X size={14} className="text-white" />
//           </button>
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-lg flex-shrink-0"
//               style={{ background: `linear-gradient(135deg, ${applicant.avatarColor}, ${applicant.avatarColor}99)` }}>
//               {initials}
//             </div>
//             <div>
//               <div className="text-white font-bold text-xl">{applicant.name}</div>
//               <div className="text-white/70 text-xs mt-0.5">{applicant.college} - {applicant.branch}</div>
//               <span className={`inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white`}>
//                 <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} /> {applicant.status}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-3">
//             {[
//               { label: "CGPA", value: applicant.cgpa, icon: <Award size={13} className="text-amber-500" /> },
//               { label: "Location", value: applicant.location, icon: <MapPin size={13} className="text-rose-500" /> },
//               { label: "Applied", value: applicant.appliedAt, icon: <Clock size={13} className="text-slate-400" /> },
//             ].map(({ label, value, icon }) => (
//               <div key={label} className="rounded-xl border border-slate-200 p-3 bg-slate-50 text-center">
//                 <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{icon}{label}</div>
//                 <div className="text-sm font-bold text-slate-800">{value}</div>
//               </div>
//             ))}
//           </div>

//           {/* Contact */}
//           <div className="rounded-xl border border-slate-200 overflow-hidden">
//             <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
//               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Contact Details</span>
//             </div>
//             <div className="divide-y divide-slate-100">
//               <div className="flex items-center justify-between px-4 py-3">
//                 <div className="flex items-center gap-2">
//                   <Mail size={13} className="text-blue-500" />
//                   <span className="text-sm text-slate-700">{applicant.email}</span>
//                 </div>
//                 <div className="flex gap-1.5">
//                   <button onClick={() => copyText(applicant.email, "email")}
//                     className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition flex items-center gap-1">
//                     {copied === "email" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
//                     {copied === "email" ? "Copied!" : "Copy"}
//                   </button>
//                   <a href={`mailto:${applicant.email}`}
//                     className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white flex items-center gap-1 transition hover:opacity-90"
//                     style={{ background: "#6366f1" }}>
//                     <Mail size={11} /> Email
//                   </a>
//                 </div>
//               </div>
//               <div className="flex items-center justify-between px-4 py-3">
//                 <div className="flex items-center gap-2">
//                   <Phone size={13} className="text-emerald-500" />
//                   <span className="text-sm text-slate-700">{applicant.phone}</span>
//                 </div>
//                 <div className="flex gap-1.5">
//                   <button onClick={() => copyText(applicant.phone, "phone")}
//                     className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition flex items-center gap-1">
//                     {copied === "phone" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
//                     {copied === "phone" ? "Copied!" : "Copy"}
//                   </button>
//                   <a href={`tel:${applicant.phone}`}
//                     className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white flex items-center gap-1 transition hover:opacity-90"
//                     style={{ background: "#10b981" }}>
//                     <Phone size={11} /> Call
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Status Update */}
//           <div className="rounded-xl border border-slate-200 p-4">
//             <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Update Application Status</div>
//             <div className="flex flex-wrap gap-2">
//               {statuses.map(st => {
//                 const sty = STATUS_STYLES[st];
//                 const active = applicant.status === st;
//                 return (
//                   <button key={st} onClick={() => onStatusChange(applicant.id, st)}
//                     className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border flex items-center gap-1.5 ${
//                       active ? `${sty.bg} ${sty.text} border-transparent` : `bg-white text-slate-500 border-slate-200 hover:bg-slate-50`
//                     }`}>
//                     {active && <Check size={10} strokeWidth={3} />}
//                     {st}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-between items-center bg-white">
//           <span className="text-xs text-slate-400">Applied {applicant.appliedAt}</span>
//           <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition"
//             style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>Close</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Toast ────────────────────────────────────────────────────────────
// function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
//   useState(() => { setTimeout(onDone, 2500); });
//   return (
//     <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-xl">
//       <Check size={15} className="text-emerald-400" /> {msg}
//     </div>
//   );
// }

// // ─── Main Component ───────────────────────────────────────────────────
// export default function JobPostResponsesPage() {
//   const [posts, setPosts] = useState<JobPost[]>(INITIAL_POSTS);
//   const [applicants, setApplicants] = useState<Applicant[]>(MOCK_APPLICANTS);
//   const [selectedId, setSelectedId] = useState<string>(INITIAL_POSTS[0].id);
//   const [tab, setTab] = useState<Tab>("applications");
//   const [statusFilter, setStatusFilter] = useState<"All" | ApplicantStatus>("All");
//   const [search, setSearch] = useState("");

//   // Modal states
//   const [showPreview, setShowPreview] = useState(false);
//   const [showReactivate, setShowReactivate] = useState(false);
//   const [viewApplicant, setViewApplicant] = useState<Applicant | null>(null);
//   const [toast, setToast] = useState<string | null>(null);
//   const [postDropdownOpen, setPostDropdownOpen] = useState(false);

//   const selected = posts.find(p => p.id === selectedId) ?? posts[0];
//   const conv = selected.visits ? ((selected.applications / selected.visits) * 100).toFixed(1) : "0";

//   const filteredApplicants = useMemo(() =>
//     applicants.filter(a => {
//       const matchesStatus = statusFilter === "All" || a.status === statusFilter;
//       const q = search.trim().toLowerCase();
//       return matchesStatus && (!q || a.name.toLowerCase().includes(q) || a.college.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q));
//     }), [statusFilter, search, applicants]);

//   const handleReactivate = (deadline: string) => {
//     setPosts(prev => prev.map(p => p.id === selected.id ? { ...p, status: "Live", deadline } : p));
//     setShowReactivate(false);
//     setToast("Job post reactivated successfully!");
//   };

//   const handleStatusChange = (id: string, status: ApplicantStatus) => {
//     setApplicants(prev => prev.map(a => a.id === id ? { ...a, status } : a));
//     setToast(`Status updated to "${status}"`);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-blue-50/40 p-4 sm:p-6 lg:p-8">

//       {/* Modals */}
//       {showPreview && <PreviewModal post={selected} onClose={() => setShowPreview(false)} />}
//       {showReactivate && <ReactivateModal post={selected} onClose={() => setShowReactivate(false)} onConfirm={handleReactivate} />}
//       {viewApplicant && <ApplicantModal applicant={viewApplicant} onClose={() => setViewApplicant(null)} onStatusChange={handleStatusChange} />}
//       {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

//       {/* Header */}
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//         <div className="flex items-center gap-3">
//           <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-600 shadow-lg shadow-blue-500/30">
//             <Briefcase className="h-6 w-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">Job Post Responses</h1>
//             <p className="text-sm text-slate-500">Track applications, analyze conversion, and share posts.</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
//             <Sparkles className="h-3.5 w-3.5" /> EMPLOYER
//           </span>
//         </div>
//       </div>

//       {/* Job Post Dropdown */}
//       <div className="mb-5 relative">
//         <button
//           onClick={() => setPostDropdownOpen(v => !v)}
//           className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm hover:border-blue-300 transition-all"
//         >
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50">
//             <Briefcase className="h-4 w-4 text-blue-600" />
//           </div>
//           <div className="text-left">
//             <div className="text-sm font-semibold text-slate-900">{selected.title}</div>
//             <div className="text-[11px] text-slate-400 mt-0.5">
//               {selected.function} - {selected.location} - Deadline {selected.deadline}
//             </div>
//           </div>
//           <ChevronDown className={`h-4 w-4 text-slate-400 ml-6 transition-transform ${postDropdownOpen ? "rotate-180" : ""}`} />
//         </button>

//         {postDropdownOpen && (
//           <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-20 w-96 overflow-hidden">
//             {posts.map(p => (
//               <button key={p.id}
//                 onClick={() => { setSelectedId(p.id); setPostDropdownOpen(false); }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition border-b border-slate-50 last:border-b-0 ${selectedId === p.id ? "bg-blue-50/60" : ""}`}>
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50">
//                   <Briefcase className="h-4 w-4 text-blue-600" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="text-sm font-medium text-slate-900 truncate">{p.title}</div>
//                   <div className="text-[11px] text-slate-400 mt-0.5">{p.function} - {p.location}</div>
//                 </div>
//                 {selectedId === p.id && <Check className="h-4 w-4 flex-shrink-0 text-blue-600" />}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="space-y-5">
//         {/* Hero card */}
//         <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-blue-200/40 to-blue-200/40 blur-3xl" />
//           <div className="relative flex flex-wrap items-start justify-between gap-4">
//             <div className="min-w-0 flex-1">
//               <div className="mb-2 flex items-center gap-2">
//                 <h2 className="text-2xl font-bold tracking-tight text-slate-900">{selected.title}</h2>
//                 <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${selected.status === "Live" ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200" : "bg-rose-100 text-rose-700 ring-1 ring-rose-200"}`}>
//                   <span className={`h-1.5 w-1.5 rounded-full ${selected.status === "Live" ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
//                   {selected.status}
//                 </span>
//               </div>
//               <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
//                 <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5 text-blue-500" />{selected.industry}</span>
//                 <span className="text-slate-300">.</span>
//                 <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-blue-500" />{selected.function}</span>
//                 <span className="text-slate-300">.</span>
//                 <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-blue-500" />{selected.location}</span>
//                 <span className="text-slate-300">.</span>
//                 <span className="inline-flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5 text-blue-500" />{selected.batch} batch</span>
//                 <span className="text-slate-300">.</span>
//                 <span className="inline-flex items-center gap-1 font-semibold text-emerald-700"><IndianRupee className="h-3.5 w-3.5" />{selected.ctc}</span>
//               </div>
//               <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
//                 <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Deadline: <span className="font-semibold text-slate-700">{selected.deadline}</span></span>
//                 <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />Created: <span className="font-semibold text-slate-700">{selected.createdAt}</span></span>
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <button onClick={() => setShowPreview(true)}
//                 className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:border-blue-300">
//                 <Eye className="h-3.5 w-3.5" /> Preview
//               </button>
//               {selected.status === "Expired" ? (
//                 <button onClick={() => setShowReactivate(true)}
//                   className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
//                   <RefreshCw className="h-3.5 w-3.5" /> Reactivate
//                 </button>
//               ) : (
//                 <button onClick={() => { setPosts(prev => prev.map(p => p.id === selected.id ? { ...p, status: "Expired" } : p)); setToast("Job post deactivated."); }}
//                   className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-red-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
//                   <XCircle className="h-3.5 w-3.5" /> Deactivate
//                 </button>
//               )}
//             </div>
//           </div>
//           {/* KPI Strip */}
//           <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
//             <KpiTile label="Link visits" value={selected.visits} Icon={Eye} accent="from-blue-500 to-blue-600" hint="+12% vs last week" />
//             <KpiTile label="Applications" value={selected.applications} Icon={Users} accent="from-blue-500 to-fuchsia-600" hint={`${selected.shortlisted} shortlisted`} />
//             <KpiTile label="Conv. rate" value={`${conv}%`} Icon={TrendingUp} accent="from-emerald-500 to-teal-600" hint="Above avg" />
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
//           <div className="flex items-center gap-1 border-b border-slate-200 px-4">
//             {([
//               { id: "applications", label: "Applications", Icon: Users },
//               { id: "analytics", label: "Analytics", Icon: BarChart2 },
//               { id: "share", label: "Share", Icon: Share2 },
//             ] as const).map(({ id, label, Icon }) => {
//               const active = tab === id;
//               return (
//                 <button key={id} onClick={() => setTab(id)}
//                   className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold transition ${active ? "text-blue-700" : "text-slate-500 hover:text-slate-800"}`}>
//                   <Icon className="h-4 w-4" />{label}
//                   {active && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-500" />}
//                 </button>
//               );
//             })}
//           </div>
//           <div className="p-4 sm:p-6">
//             {tab === "applications" && (
//               <ApplicationsTab search={search} setSearch={setSearch} statusFilter={statusFilter}
//                 setStatusFilter={setStatusFilter} applicants={filteredApplicants} onViewApplicant={setViewApplicant} onToast={setToast} />
//             )}
//             {tab === "analytics" && <AnalyticsTab post={selected} />}
//             {tab === "share" && <ShareTab post={selected} onToast={setToast} />}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── KPI Tile ─────────────────────────────────────────────────────────
// function KpiTile({ label, value, Icon, accent, hint }: {
//   label: string; value: number | string;
//   Icon: React.ComponentType<{ className?: string }>;
//   accent: string; hint?: string;
// }) {
//   return (
//     <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
//       <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
//       <div className="flex items-start justify-between">
//         <div>
//           <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
//           <p className="mt-1 text-3xl font-black tracking-tight text-slate-900">{value}</p>
//           {hint && <p className="mt-1 text-[11px] font-medium text-slate-400">{hint}</p>}
//         </div>
//         <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-md`}>
//           <Icon className="h-5 w-5" />
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Applications Tab ─────────────────────────────────────────────────
// function ApplicationsTab({ search, setSearch, statusFilter, setStatusFilter, applicants, onViewApplicant, onToast }: {
//   search: string; setSearch: (v: string) => void;
//   statusFilter: "All" | ApplicantStatus; setStatusFilter: (v: "All" | ApplicantStatus) => void;
//   applicants: Applicant[]; onViewApplicant: (a: Applicant) => void;
//   onToast: (msg: string) => void;
// }) {
//   const statuses: ("All" | ApplicantStatus)[] = ["All", "New", "Reviewed", "Shortlisted", "Rejected", "Offer made"];
//   const allCount = applicants.length;

//   const handleExport = () => {
//     const csv = ["Name,College,Branch,CGPA,Email,Phone,Status,Applied",
//       ...applicants.map(a => `${a.name},${a.college},${a.branch},${a.cgpa},${a.email},${a.phone},${a.status},${a.appliedAt}`)
//     ].join("\n");
//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url; link.download = "applicants.csv"; link.click();
//     onToast("Exported applicants as CSV!");
//   };

//   return (
//     <div>
//       <div className="mb-4 flex flex-wrap items-center gap-2">
//         <div className="relative min-w-[220px] flex-1">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//           <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, college, branch..."
//             className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" />
//         </div>
//         <button onClick={handleExport}
//           className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
//           <Download className="h-4 w-4" /> Export CSV
//         </button>
//       </div>
//       <div className="mb-4 flex flex-wrap gap-1.5">
//         {statuses.map(s => {
//           const active = statusFilter === s;
//           const count = s === "All" ? allCount : applicants.filter(a => a.status === s).length;
//           return (
//             <button key={s} onClick={() => setStatusFilter(s)}
//               className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${active ? "bg-gradient-to-r from-blue-600 to-blue-600 text-white shadow-md shadow-blue-500/30" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
//               {s}
//               <span className={`rounded-full px-1.5 py-0 text-[10px] ${active ? "bg-white/20" : "bg-white"}`}>{count}</span>
//             </button>
//           );
//         })}
//       </div>
//       {applicants.length === 0 ? <EmptyState /> : (
//         <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
//           {applicants.map(a => <ApplicantCard key={a.id} a={a} onView={() => onViewApplicant(a)} />)}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── Applicant Card ───────────────────────────────────────────────────
// function ApplicantCard({ a, onView }: { a: Applicant; onView: () => void }) {
//   const s = STATUS_STYLES[a.status];
//   const initials = a.name.split(" ").map(n => n[0]).slice(0, 2).join("");
//   return (
//     <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg">
//       <div className="flex items-start gap-3">
//         <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-bold text-white shadow-md"
//           style={{ background: `linear-gradient(135deg, ${a.avatarColor}, ${a.avatarColor}cc)` }}>
//           {initials}
//         </div>
//         <div className="min-w-0 flex-1">
//           <div className="flex items-start justify-between gap-2">
//             <div className="min-w-0">
//               <h4 className="truncate text-sm font-bold text-slate-900">{a.name}</h4>
//               <p className="truncate text-xs text-slate-500">{a.college} - {a.branch}</p>
//             </div>
//             <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${s.bg} ${s.text}`}>
//               <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />{a.status}
//             </span>
//           </div>
//           <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
//             <span className="inline-flex items-center gap-1"><Award className="h-3 w-3 text-amber-500" />CGPA <span className="font-bold text-slate-700">{a.cgpa}</span></span>
//             <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{a.location}</span>
//             <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{a.appliedAt}</span>
//           </div>
//           <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
//             <a href={`mailto:${a.email}`}
//               className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
//               <Mail className="h-3 w-3" /> Email
//             </a>
//             <a href={`tel:${a.phone}`}
//               className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
//               <Phone className="h-3 w-3" /> Call
//             </a>
//             <button onClick={onView}
//               className="ml-auto inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-blue-600 to-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:shadow-md">
//               View <ChevronRight className="h-3 w-3" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function EmptyState() {
//   return (
//     <div className="grid place-items-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-12 text-center">
//       <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-100">
//         <Users className="h-7 w-7 text-blue-600" />
//       </div>
//       <h3 className="mt-3 text-sm font-bold text-slate-900">No applications yet</h3>
//       <p className="mt-1 max-w-sm text-xs text-slate-500">Share your job post link to start receiving applications.</p>
//     </div>
//   );
// }

// // ─── Analytics Tab ────────────────────────────────────────────────────
// function AnalyticsTab({ post }: { post: JobPost }) {
//   const conv = post.visits ? (post.applications / post.visits) * 100 : 0;
//   const shortlistRate = post.applications ? (post.shortlisted / post.applications) * 100 : 0;
//   const funnel = [
//     { label: "Link visits", value: post.visits, pct: 100, color: "from-blue-500 to-blue-600" },
//     { label: "Applications", value: post.applications, pct: conv, color: "from-blue-500 to-fuchsia-600" },
//     { label: "Shortlisted", value: post.shortlisted, pct: (post.shortlisted / Math.max(post.visits, 1)) * 100, color: "from-emerald-500 to-teal-600" },
//   ];
//   return (
//     <div className="space-y-5">
//       <div>
//         <h3 className="mb-3 text-sm font-bold text-slate-900">Application funnel</h3>
//         <div className="space-y-2">
//           {funnel.map(f => (
//             <div key={f.label} className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4">
//               <div className="flex items-center justify-between gap-4">
//                 <span className="text-sm font-semibold text-slate-700">{f.label}</span>
//                 <div className="flex items-center gap-3">
//                   <span className="text-2xl font-black tracking-tight text-slate-900">{f.value}</span>
//                   <span className="text-xs font-semibold text-slate-400">{f.pct.toFixed(1)}%</span>
//                 </div>
//               </div>
//               <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
//                 <div className={`h-full rounded-full bg-gradient-to-r ${f.color} transition-all duration-700`} style={{ width: `${Math.max(f.pct, 2)}%` }} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-blue-50 to-blue-50 p-4">
//           <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Conversion rate</p>
//           <p className="mt-1 text-3xl font-black text-slate-900">{conv.toFixed(1)}%</p>
//           <p className="mt-1 text-[11px] text-slate-500">Visits to Applications</p>
//         </div>
//         <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
//           <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Shortlist rate</p>
//           <p className="mt-1 text-3xl font-black text-slate-900">{shortlistRate.toFixed(1)}%</p>
//           <p className="mt-1 text-[11px] text-slate-500">Applications to Shortlisted</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Share Tab ────────────────────────────────────────────────────────
// function ShareTab({ post, onToast }: { post: JobPost; onToast: (msg: string) => void }) {
//   const slug = post.title.toLowerCase().replace(/\s+/g, "-");
//   const links = [
//     { label: "LinkedIn post link", icon: Link2, url: `https://tpobridge.com/jobs/company/${slug}?utm_source=linkedin`, accent: "from-sky-500 to-blue-600" },
//     { label: "WhatsApp share link", icon: MessageSquare, url: `https://tpobridge.com/jobs/company/${slug}?utm_source=whatsapp`, accent: "from-emerald-500 to-green-600" },
//     { label: "Email / direct link", icon: Mail, url: `https://tpobridge.com/jobs/company/${slug}?utm_source=email`, accent: "from-blue-500 to-fuchsia-600" },
//   ];
//   const caption = `We are hiring - ${post.title} at our company\n\nIndustry: ${post.industry}\nLocation: ${post.location}\nCTC: ${post.ctc}\n\nApply here:\nhttps://tpobridge.com/jobs/company/${slug}\n\n#Hiring #Jobs #TPOBridge`;

//   return (
//     <div className="space-y-5">
//       <div>
//         <h3 className="mb-3 text-sm font-bold text-slate-900">Your job post links</h3>
//         <div className="space-y-2">
//           {links.map(l => (
//             <div key={l.label} className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-md">
//               <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${l.accent} text-white shadow-md`}>
//                 <l.icon className="h-5 w-5" />
//               </div>
//               <div className="min-w-0 flex-1">
//                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{l.label}</p>
//                 <p className="truncate font-mono text-xs text-slate-700">{l.url}</p>
//               </div>
//               <button onClick={() => { navigator.clipboard?.writeText(l.url); onToast("Link copied!"); }}
//                 className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
//                 <Copy className="h-3.5 w-3.5" /> Copy
//               </button>
//               <a href={l.url} target="_blank" rel="noreferrer"
//                 className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-blue-600">
//                 <ExternalLink className="h-4 w-4" />
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/40 p-4">
//         <div className="mb-3 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <FileText className="h-4 w-4 text-blue-600" />
//             <h3 className="text-sm font-bold text-slate-900">Ready-to-post caption</h3>
//           </div>
//           <button onClick={() => { navigator.clipboard?.writeText(caption); onToast("Caption copied!"); }}
//             className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
//             <Copy className="h-3.5 w-3.5" /> Copy
//           </button>
//         </div>
//         <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-relaxed text-slate-700">{caption}</pre>
//         <div className="mt-3 flex gap-2">
//           <button onClick={() => onToast("Opening share options...")}
//             className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
//             <Send className="h-3.5 w-3.5" /> Share now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }




import { useState, useMemo, useEffect } from "react";
import {
  Search, Download, Share2, Copy, ExternalLink, ChevronDown,
  Eye, Users, TrendingUp, Clock, XCircle, Mail,
  Phone, MapPin, GraduationCap, Award, Briefcase, ChevronRight,
  BarChart2, Sparkles, Calendar, IndianRupee, Building2, Link2,
  MessageSquare, Send, FileText, RefreshCw, X,
  Check, AlertTriangle,
} from "lucide-react";
import { type JobPost, getCreatedJobs } from "./JobPostWizard";

export type ApplicantStatus = "New" | "Reviewed" | "Shortlisted" | "Rejected" | "Offer made";
type Tab = "applications" | "analytics" | "share";

interface Applicant {
  id: string;
  name: string;
  college: string;
  branch: string;
  cgpa: number;
  email: string;
  phone: string;
  location: string;
  status: ApplicantStatus;
  appliedAt: string;
  avatarColor: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────
const INITIAL_POSTS: JobPost[] = [
  {
    id: "1", title: "Software Developer", industry: "Information Technology",
    function: "Software Engineering", location: "Bengaluru", batch: "2027",
    ctc: "Rs 5-6 LPA", status: "Live", createdAt: "18 Jun 2026", deadline: "25 Jul 2026",
    visits: 248, applications: 34, shortlisted: 8,
    jobLink: "https://tpobridge.com/j/software-developer-a1b2",
  },
  {
    id: "2", title: "Software Developer", industry: "Information Technology",
    function: "Software Engineering", location: "Bengaluru", batch: "2027",
    ctc: "Rs 5-6 LPA", status: "Expired", createdAt: "18 Jun 2026", deadline: "25 May 2026",
    visits: 156, applications: 22, shortlisted: 5,
    jobLink: "https://tpobridge.com/j/software-developer-c3d4",
  },
  {
    id: "3", title: "Test Software Engineer", industry: "Information Technology",
    function: "Quality Assurance", location: "Bengaluru", batch: "2027",
    ctc: "Rs 4-5 LPA", status: "Live", createdAt: "12 Jun 2026", deadline: "30 Jul 2026",
    visits: 89, applications: 12, shortlisted: 3,
    jobLink: "https://tpobridge.com/j/test-software-engineer-e5f6",
  },
];

const MOCK_APPLICANTS: Applicant[] = [
  { id: "a1", name: "Aarav Sharma", college: "IIT Bombay", branch: "Computer Science", cgpa: 9.2, email: "aarav.s@iitb.ac.in", phone: "+91 98765 43210", location: "Mumbai", status: "Shortlisted", appliedAt: "2 hrs ago", avatarColor: "#6366f1" },
  { id: "a2", name: "Priya Patel", college: "NIT Surathkal", branch: "Information Tech", cgpa: 8.7, email: "priya.p@nitk.edu.in", phone: "+91 98123 45678", location: "Surat", status: "Reviewed", avatarColor: "#9333ea" },
  { id: "a3", name: "Rohan Verma", college: "BITS Pilani", branch: "Electronics", cgpa: 8.9, email: "rohan.v@bits.ac.in", phone: "+91 99887 76543", location: "Pilani", status: "New", appliedAt: "1 day ago", avatarColor: "#10b981" },
  { id: "a4", name: "Sneha Iyer", college: "VIT Vellore", branch: "Computer Science", cgpa: 9.0, email: "sneha.i@vit.ac.in", phone: "+91 95432 10987", location: "Chennai", status: "Offer made", appliedAt: "2 days ago", avatarColor: "#f59e0b" },
  { id: "a5", name: "Karan Mehta", college: "DTU Delhi", branch: "Software Engineering", cgpa: 8.5, email: "karan.m@dtu.ac.in", phone: "+91 97654 32109", location: "Delhi", status: "Rejected", appliedAt: "3 days ago", avatarColor: "#ef4444" },
  { id: "a6", name: "Ananya Reddy", college: "IIIT Hyderabad", branch: "Computer Science", cgpa: 9.4, email: "ananya.r@iiit.ac.in", phone: "+91 96543 21098", location: "Hyderabad", status: "Shortlisted", appliedAt: "3 days ago", avatarColor: "#3b82f6" },
];

const STATUS_STYLES: Record<ApplicantStatus, { bg: string; text: string; dot: string }> = {
  "New":         { bg: "bg-blue-50",    text: "text-blue-700",    dot: "bg-blue-500" },
  "Reviewed":    { bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-500" },
  "Shortlisted": { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "Rejected":    { bg: "bg-rose-50",    text: "text-rose-700",    dot: "bg-rose-500" },
  "Offer made":  { bg: "bg-blue-50",  text: "text-blue-700",  dot: "bg-blue-500" },
};

// ─── Preview Modal ────────────────────────────────────────────────────
function PreviewModal({ post, onClose }: { post: JobPost; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "88vh" }} onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a,#6366f1)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
            <X size={14} className="text-white" />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Briefcase size={22} className="text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-lg">{post.title}</div>
              <div className="text-white/60 text-xs">{post.industry} - {post.location}</div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{post.status}</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{post.batch} Batch</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {post.deadline}</span>
          </div>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "CTC / Stipend", value: post.ctc, icon: <IndianRupee size={13} className="text-emerald-500" /> },
              { label: "Function", value: post.function, icon: <Briefcase size={13} className="text-blue-500" /> },
              { label: "Location", value: post.location, icon: <MapPin size={13} className="text-rose-500" /> },
              { label: "Created", value: post.createdAt, icon: <Calendar size={13} className="text-amber-500" /> },
            ].map(({ label, value, icon }) => (
              <div key={label} className="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{icon}{label}</div>
                <div className="text-sm font-bold text-slate-800">{value}</div>
              </div>
            ))}
          </div>
          {post.description && (
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Job Description</div>
              <p className="text-sm text-slate-700 leading-relaxed">{post.description}</p>
            </div>
          )}
          {post.skills && post.skills.length > 0 && (
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Required Skills</div>
              <div className="flex flex-wrap gap-2">
                {post.skills.map((skill, i) => (
                  <span key={i} className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{skill}</span>
                ))}
              </div>
            </div>
          )}
          {post.responsibilities && post.responsibilities.length > 0 && (
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Responsibilities</div>
              <ul className="space-y-2">
                {post.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 text-white text-[10px] flex items-center justify-center font-bold">{i + 1}</div>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">How candidates will see this post</div>
            <p className="text-sm text-slate-700 leading-relaxed">
              We are hiring a <strong>{post.title}</strong> to join our team in {post.location}. This is a {post.function} role in the {post.industry} industry open to {post.batch} batch graduates.
              CTC offered: <strong>{post.ctc}</strong>. Apply before <strong>{post.deadline}</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-blue-200 p-4 bg-blue-50">
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">Application Link</div>
            <div className="font-mono text-xs text-blue-800 bg-white rounded-lg px-3 py-2 border border-blue-200 truncate">
              {post.jobLink || `https://tpobridge.com/jobs/company/${post.title.toLowerCase().replace(/\s+/g, "-")}`}
            </div>
            <button
              onClick={() => navigator.clipboard?.writeText(post.jobLink || `https://tpobridge.com/jobs/company/${post.title.toLowerCase().replace(/\s+/g, "-")}`)}
              className="mt-2 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition flex items-center gap-1"
            >
              <Copy size={12} /> Copy Link
            </button>
          </div>
        </div>
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
          <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition"
            style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>Close Preview</button>
        </div>
      </div>
    </div>
  );
}

// ─── Created Links Modal ──────────────────────────────────────────────
function CreatedLinksModal({ posts, onClose, onPreview }: { posts: JobPost[]; onClose: () => void; onPreview: (post: JobPost) => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyLink = (post: JobPost) => {
    const link = post.jobLink || `https://tpobridge.com/jobs/${post.id}`;
    navigator.clipboard?.writeText(link);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-pink-500 flex items-center justify-center">
              <Link2 size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">My Created Links</h2>
              <p className="text-xs text-slate-500">{posts.length} job post{posts.length !== 1 ? "s" : ""} created</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition">
            <X size={14} className="text-slate-500" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-4">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <Link2 size={28} className="text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-700">No created links yet</p>
              <p className="text-xs text-slate-500 mt-1">Create a job post to generate a shareable link</p>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div key={post.id} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:shadow-md transition">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center flex-shrink-0">
                      <Briefcase size={18} className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-bold text-slate-900 truncate">{post.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${post.status === "Live" ? "bg-emerald-100 text-emerald-700" : post.status === "Expired" ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-600"}`}>
                          {post.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{post.function} - {post.location}</p>
                      <div className="mt-2 flex items-center gap-2 font-mono text-xs text-blue-700 bg-blue-50 rounded-lg px-2 py-1.5 truncate">
                        <Link2 size={12} className="flex-shrink-0" />
                        <span className="truncate">{post.jobLink || `https://tpobridge.com/jobs/${post.id}`}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => copyLink(post)}
                      className="flex-1 px-3 py-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition flex items-center justify-center gap-1"
                    >
                      {copiedId === post.id ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      {copiedId === post.id ? "Copied!" : "Copy Link"}
                    </button>
                    <button
                      onClick={() => { onClose(); onPreview(post); }}
                      className="flex-1 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-600 text-xs font-semibold text-white hover:opacity-90 transition flex items-center justify-center gap-1"
                    >
                      <Eye size={14} /> Preview
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-end bg-white">
          <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 transition">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Reactivate Modal ────────────────────────────────────────────────
function ReactivateModal({ post, onClose, onConfirm }: { post: JobPost; onClose: () => void; onConfirm: (deadline: string) => void }) {
  const [deadline, setDeadline] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-100">
              <RefreshCw size={16} className="text-emerald-600" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Reactivate Job Post</h2>
              <p className="text-xs text-slate-400">{post.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"><X size={13} className="text-slate-500" /></button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
            <AlertTriangle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-700">This post expired on <strong>{post.deadline}</strong>. Set a new deadline to make it live again.</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">New Deadline <span className="text-red-400">*</span></label>
            <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
          <button onClick={() => deadline && onConfirm(deadline)}
            disabled={!deadline}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-md hover:opacity-90 transition disabled:opacity-40"
            style={{ background: "linear-gradient(135deg,#10b981,#2563eb)" }}>
            <RefreshCw size={13} className="inline mr-1.5" /> Reactivate
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Applicant Detail Modal ───────────────────────────────────────────
function ApplicantModal({ applicant, onClose, onStatusChange }: {
  applicant: Applicant;
  onClose: () => void;
  onStatusChange: (id: string, status: ApplicantStatus) => void;
}) {
  const s = STATUS_STYLES[applicant.status];
  const initials = applicant.name.split(" ").map(n => n[0]).slice(0, 2).join("");
  const statuses: ApplicantStatus[] = ["New", "Reviewed", "Shortlisted", "Rejected", "Offer made"];
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copyText = (text: string, type: "email" | "phone") => {
    navigator.clipboard?.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "88vh" }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-6 pt-5 pb-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a,#6366f1)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
            <X size={14} className="text-white" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-lg flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${applicant.avatarColor}, ${applicant.avatarColor}99)` }}>
              {initials}
            </div>
            <div>
              <div className="text-white font-bold text-xl">{applicant.name}</div>
              <div className="text-white/70 text-xs mt-0.5">{applicant.college} - {applicant.branch}</div>
              <span className={`inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white`}>
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} /> {applicant.status}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "CGPA", value: applicant.cgpa, icon: <Award size={13} className="text-amber-500" /> },
              { label: "Location", value: applicant.location, icon: <MapPin size={13} className="text-rose-500" /> },
              { label: "Applied", value: applicant.appliedAt, icon: <Clock size={13} className="text-slate-400" /> },
            ].map(({ label, value, icon }) => (
              <div key={label} className="rounded-xl border border-slate-200 p-3 bg-slate-50 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{icon}{label}</div>
                <div className="text-sm font-bold text-slate-800">{value}</div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Contact Details</span>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-blue-500" />
                  <span className="text-sm text-slate-700">{applicant.email}</span>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => copyText(applicant.email, "email")}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition flex items-center gap-1">
                    {copied === "email" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                    {copied === "email" ? "Copied!" : "Copy"}
                  </button>
                  <a href={`mailto:${applicant.email}`}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white flex items-center gap-1 transition hover:opacity-90"
                    style={{ background: "#6366f1" }}>
                    <Mail size={11} /> Email
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-emerald-500" />
                  <span className="text-sm text-slate-700">{applicant.phone}</span>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => copyText(applicant.phone, "phone")}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition flex items-center gap-1">
                    {copied === "phone" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                    {copied === "phone" ? "Copied!" : "Copy"}
                  </button>
                  <a href={`tel:${applicant.phone}`}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white flex items-center gap-1 transition hover:opacity-90"
                    style={{ background: "#10b981" }}>
                    <Phone size={11} /> Call
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Status Update */}
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Update Application Status</div>
            <div className="flex flex-wrap gap-2">
              {statuses.map(st => {
                const sty = STATUS_STYLES[st];
                const active = applicant.status === st;
                return (
                  <button key={st} onClick={() => onStatusChange(applicant.id, st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border flex items-center gap-1.5 ${
                      active ? `${sty.bg} ${sty.text} border-transparent` : `bg-white text-slate-500 border-slate-200 hover:bg-slate-50`
                    }`}>
                    {active && <Check size={10} strokeWidth={3} />}
                    {st}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-between items-center bg-white">
          <span className="text-xs text-slate-400">Applied {applicant.appliedAt}</span>
          <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition"
            style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────
function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useState(() => { setTimeout(onDone, 2500); });
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-xl">
      <Check size={15} className="text-emerald-400" /> {msg}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────
export default function JobPostResponsesPage() {
  const [createdPosts, setCreatedPosts] = useState<JobPost[]>([]);
  const [posts, setPosts] = useState<JobPost[]>(INITIAL_POSTS);
  const [applicants, setApplicants] = useState<Applicant[]>(MOCK_APPLICANTS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_POSTS[0].id);
  const [tab, setTab] = useState<Tab>("applications");
  const [statusFilter, setStatusFilter] = useState<"All" | ApplicantStatus>("All");
  const [search, setSearch] = useState("");

  // Modal states
  const [showPreview, setShowPreview] = useState(false);
  const [showReactivate, setShowReactivate] = useState(false);
  const [showCreatedLinks, setShowCreatedLinks] = useState(false);
  const [previewPost, setPreviewPost] = useState<JobPost | null>(null);
  const [viewApplicant, setViewApplicant] = useState<Applicant | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [postDropdownOpen, setPostDropdownOpen] = useState(false);

  // Load created posts from localStorage on mount
  useEffect(() => {
    const stored = getCreatedJobs();
    setCreatedPosts(stored);
  }, []);

  // Merge posts whenever createdPosts changes
  useEffect(() => {
    setPosts([...INITIAL_POSTS, ...createdPosts]);
  }, [createdPosts]);

  // Refresh created posts when window gains focus (user returns from wizard)
  useEffect(() => {
    const handleFocus = () => {
      setCreatedPosts(getCreatedJobs());
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const selected = posts.find(p => p.id === selectedId) ?? posts[0];
  const conv = selected.visits ? ((selected.applications / selected.visits) * 100).toFixed(1) : "0";

  const filteredApplicants = useMemo(() =>
    applicants.filter(a => {
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      const q = search.trim().toLowerCase();
      return matchesStatus && (!q || a.name.toLowerCase().includes(q) || a.college.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q));
    }), [statusFilter, search, applicants]);

  const handleReactivate = (deadline: string) => {
    setPosts(prev => prev.map(p => p.id === selected.id ? { ...p, status: "Live", deadline } : p));
    setShowReactivate(false);
    setToast("Job post reactivated successfully!");
  };

  const handleStatusChange = (id: string, status: ApplicantStatus) => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    setToast(`Status updated to "${status}"`);
  };

  const handleOpenPreview = (post: JobPost) => {
    setPreviewPost(post);
    setShowPreview(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-blue-50/40 p-4 sm:p-6 lg:p-8">

      {/* Modals */}
      {showPreview && previewPost && <PreviewModal post={previewPost} onClose={() => setShowPreview(false)} />}
      {showReactivate && <ReactivateModal post={selected} onClose={() => setShowReactivate(false)} onConfirm={handleReactivate} />}
      {showCreatedLinks && <CreatedLinksModal posts={createdPosts} onClose={() => setShowCreatedLinks(false)} onPreview={handleOpenPreview} />}
      {viewApplicant && <ApplicantModal applicant={viewApplicant} onClose={() => setViewApplicant(null)} onStatusChange={handleStatusChange} />}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-600 shadow-lg shadow-blue-500/30">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Job Post Responses</h1>
            <p className="text-sm text-slate-500">Track applications, analyze conversion, and share posts.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <Sparkles className="h-3.5 w-3.5" /> EMPLOYER
          </span>
        </div>
      </div>

      {/* Job Post Dropdown */}
      <div className="mb-5 relative">
        <button
          onClick={() => setPostDropdownOpen(v => !v)}
          className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm hover:border-blue-300 transition-all"
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50">
            <Briefcase className="h-4 w-4 text-blue-600" />
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-slate-900">{selected.title}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {selected.function} - {selected.location} - Deadline {selected.deadline}
            </div>
          </div>
          <ChevronDown className={`h-4 w-4 text-slate-400 ml-6 transition-transform ${postDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {postDropdownOpen && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-20 w-96 overflow-hidden">
            {posts.map(p => (
              <button key={p.id}
                onClick={() => { setSelectedId(p.id); setPostDropdownOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition border-b border-slate-50 last:border-b-0 ${selectedId === p.id ? "bg-blue-50/60" : ""}`}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-50">
                  <Briefcase className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-900 truncate">{p.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{p.function} - {p.location}</div>
                </div>
                {selectedId === p.id && <Check className="h-4 w-4 flex-shrink-0 text-blue-600" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-5">
        {/* Hero card */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-blue-200/40 to-blue-200/40 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">{selected.title}</h2>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${selected.status === "Live" ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200" : "bg-rose-100 text-rose-700 ring-1 ring-rose-200"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${selected.status === "Live" ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                  {selected.status}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5 text-blue-500" />{selected.industry}</span>
                <span className="text-slate-300">.</span>
                <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-blue-500" />{selected.function}</span>
                <span className="text-slate-300">.</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-blue-500" />{selected.location}</span>
                <span className="text-slate-300">.</span>
                <span className="inline-flex items-center gap-1"><GraduationCap className="h-3.5 w-3.5 text-blue-500" />{selected.batch} batch</span>
                <span className="text-slate-300">.</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700"><IndianRupee className="h-3.5 w-3.5" />{selected.ctc}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Deadline: <span className="font-semibold text-slate-700">{selected.deadline}</span></span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />Created: <span className="font-semibold text-slate-700">{selected.createdAt}</span></span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleOpenPreview(selected)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:border-blue-300">
                <Eye className="h-3.5 w-3.5" /> Preview
              </button>
              {selected.status === "Expired" ? (
                <button onClick={() => setShowReactivate(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
                  <RefreshCw className="h-3.5 w-3.5" /> Reactivate
                </button>
              ) : (
                <button onClick={() => { setPosts(prev => prev.map(p => p.id === selected.id ? { ...p, status: "Expired" } : p)); setToast("Job post deactivated."); }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-red-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
                  <XCircle className="h-3.5 w-3.5" /> Deactivate
                </button>
              )}
            </div>
          </div>
          {/* KPI Strip */}
          <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <KpiTile label="Link visits" value={selected.visits} Icon={Eye} accent="from-blue-500 to-blue-600" hint="+12% vs last week" />
            <KpiTile label="Applications" value={selected.applications} Icon={Users} accent="from-blue-500 to-fuchsia-600" hint={`${selected.shortlisted} shortlisted`} />
            <KpiTile label="Conv. rate" value={`${conv}%`} Icon={TrendingUp} accent="from-emerald-500 to-teal-600" hint="Above avg" />
          </div>
        </div>

        {/* Tabs */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-1 border-b border-slate-200 px-4">
            {([
              { id: "applications", label: "Applications", Icon: Users },
              { id: "analytics", label: "Analytics", Icon: BarChart2 },
              { id: "share", label: "Share", Icon: Share2 },
            ] as const).map(({ id, label, Icon }) => {
              const active = tab === id;
              return (
                <button key={id} onClick={() => setTab(id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold transition ${active ? "text-blue-700" : "text-slate-500 hover:text-slate-800"}`}>
                  <Icon className="h-4 w-4" />{label}
                  {active && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-500" />}
                </button>
              );
            })}
          </div>
          <div className="p-4 sm:p-6">
            {tab === "applications" && (
              <ApplicationsTab search={search} setSearch={setSearch} statusFilter={statusFilter}
                setStatusFilter={setStatusFilter} applicants={filteredApplicants} onViewApplicant={setViewApplicant} onToast={setToast} />
            )}
            {tab === "analytics" && <AnalyticsTab post={selected} />}
            {tab === "share" && <ShareTab post={selected} onToast={setToast} />}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── KPI Tile ─────────────────────────────────────────────────────────
function KpiTile({ label, value, Icon, accent, hint }: {
  label: string; value: number | string;
  Icon: React.ComponentType<{ className?: string }>;
  accent: string; hint?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-black tracking-tight text-slate-900">{value}</p>
          {hint && <p className="mt-1 text-[11px] font-medium text-slate-400">{hint}</p>}
        </div>
        <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-md`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

// ─── Applications Tab ─────────────────────────────────────────────────
function ApplicationsTab({ search, setSearch, statusFilter, setStatusFilter, applicants, onViewApplicant, onToast }: {
  search: string; setSearch: (v: string) => void;
  statusFilter: "All" | ApplicantStatus; setStatusFilter: (v: "All" | ApplicantStatus) => void;
  applicants: Applicant[]; onViewApplicant: (a: Applicant) => void;
  onToast: (msg: string) => void;
}) {
  const statuses: ("All" | ApplicantStatus)[] = ["All", "New", "Reviewed", "Shortlisted", "Rejected", "Offer made"];
  const allCount = applicants.length;

  const handleExport = () => {
    const csv = ["Name,College,Branch,CGPA,Email,Phone,Status,Applied",
      ...applicants.map(a => `${a.name},${a.college},${a.branch},${a.cgpa},${a.email},${a.phone},${a.status},${a.appliedAt}`)
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "applicants.csv"; link.click();
    onToast("Exported applicants as CSV!");
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, college, branch..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" />
        </div>
        <button onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {statuses.map(s => {
          const active = statusFilter === s;
          const count = s === "All" ? allCount : applicants.filter(a => a.status === s).length;
          return (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${active ? "bg-gradient-to-r from-blue-600 to-blue-600 text-white shadow-md shadow-blue-500/30" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {s}
              <span className={`rounded-full px-1.5 py-0 text-[10px] ${active ? "bg-white/20" : "bg-white"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      {applicants.length === 0 ? <EmptyState /> : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {applicants.map(a => <ApplicantCard key={a.id} a={a} onView={() => onViewApplicant(a)} />)}
        </div>
      )}
    </div>
  );
}

// ─── Applicant Card ───────────────────────────────────────────────────
function ApplicantCard({ a, onView }: { a: Applicant; onView: () => void }) {
  const s = STATUS_STYLES[a.status];
  const initials = a.name.split(" ").map(n => n[0]).slice(0, 2).join("");
  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg">
      <div className="flex items-start gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-bold text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${a.avatarColor}, ${a.avatarColor}cc)` }}>
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="truncate text-sm font-bold text-slate-900">{a.name}</h4>
              <p className="truncate text-xs text-slate-500">{a.college} - {a.branch}</p>
            </div>
            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${s.bg} ${s.text}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />{a.status}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1"><Award className="h-3 w-3 text-amber-500" />CGPA <span className="font-bold text-slate-700">{a.cgpa}</span></span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{a.location}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{a.appliedAt}</span>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
            <a href={`mailto:${a.email}`}
              className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
              <Mail className="h-3 w-3" /> Email
            </a>
            <a href={`tel:${a.phone}`}
              className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
              <Phone className="h-3 w-3" /> Call
            </a>
            <button onClick={onView}
              className="ml-auto inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-blue-600 to-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm transition hover:shadow-md">
              View <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-100">
        <Users className="h-7 w-7 text-blue-600" />
      </div>
      <h3 className="mt-3 text-sm font-bold text-slate-900">No applications yet</h3>
      <p className="mt-1 max-w-sm text-xs text-slate-500">Share your job post link to start receiving applications.</p>
    </div>
  );
}

// ─── Analytics Tab ────────────────────────────────────────────────────
function AnalyticsTab({ post }: { post: JobPost }) {
  const conv = post.visits ? (post.applications / post.visits) * 100 : 0;
  const shortlistRate = post.applications ? (post.shortlisted / post.applications) * 100 : 0;
  const funnel = [
    { label: "Link visits", value: post.visits, pct: 100, color: "from-blue-500 to-blue-600" },
    { label: "Applications", value: post.applications, pct: conv, color: "from-blue-500 to-fuchsia-600" },
    { label: "Shortlisted", value: post.shortlisted, pct: (post.shortlisted / Math.max(post.visits, 1)) * 100, color: "from-emerald-500 to-teal-600" },
  ];
  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-3 text-sm font-bold text-slate-900">Application funnel</h3>
        <div className="space-y-2">
          {funnel.map(f => (
            <div key={f.label} className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-slate-700">{f.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black tracking-tight text-slate-900">{f.value}</span>
                  <span className="text-xs font-semibold text-slate-400">{f.pct.toFixed(1)}%</span>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full bg-gradient-to-r ${f.color} transition-all duration-700`} style={{ width: `${Math.max(f.pct, 2)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-blue-50 to-blue-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Conversion rate</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{conv.toFixed(1)}%</p>
          <p className="mt-1 text-[11px] text-slate-500">Visits to Applications</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Shortlist rate</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{shortlistRate.toFixed(1)}%</p>
          <p className="mt-1 text-[11px] text-slate-500">Applications to Shortlisted</p>
        </div>
      </div>
    </div>
  );
}

// ─── Share Tab ────────────────────────────────────────────────────────
function ShareTab({ post, onToast }: { post: JobPost; onToast: (msg: string) => void }) {
  const slug = post.title.toLowerCase().replace(/\s+/g, "-");
  const links = [
    { label: "LinkedIn post link", icon: Link2, url: post.jobLink || `https://tpobridge.com/jobs/company/${slug}?utm_source=linkedin`, accent: "from-sky-500 to-blue-600" },
    { label: "WhatsApp share link", icon: MessageSquare, url: post.jobLink || `https://tpobridge.com/jobs/company/${slug}?utm_source=whatsapp`, accent: "from-emerald-500 to-green-600" },
    { label: "Email / direct link", icon: Mail, url: post.jobLink || `https://tpobridge.com/jobs/company/${slug}?utm_source=email`, accent: "from-blue-500 to-fuchsia-600" },
  ];
  const caption = `We are hiring - ${post.title} at our company\n\nIndustry: ${post.industry}\nLocation: ${post.location}\nCTC: ${post.ctc}\n\nApply here:\n${post.jobLink || `https://tpobridge.com/jobs/company/${slug}`}\n\n#Hiring #Jobs #TPOBridge`;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-3 text-sm font-bold text-slate-900">Your job post links</h3>
        <div className="space-y-2">
          {links.map(l => (
            <div key={l.label} className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-md">
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${l.accent} text-white shadow-md`}>
                <l.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{l.label}</p>
                <p className="truncate font-mono text-xs text-slate-700">{l.url}</p>
              </div>
              <button onClick={() => { navigator.clipboard?.writeText(l.url); onToast("Link copied!"); }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
                <Copy className="h-3.5 w-3.5" /> Copy
              </button>
              <a href={l.url} target="_blank" rel="noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-blue-600">
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/40 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Ready-to-post caption</h3>
          </div>
          <button onClick={() => { navigator.clipboard?.writeText(caption); onToast("Caption copied!"); }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
            <Copy className="h-3.5 w-3.5" /> Copy
          </button>
        </div>
        <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-relaxed text-slate-700">{caption}</pre>
        <div className="mt-3 flex gap-2">
          <button onClick={() => onToast("Opening share options...")}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:shadow-lg">
            <Send className="h-3.5 w-3.5" /> Share now
          </button>
        </div>
      </div>
    </div>
  );
}
