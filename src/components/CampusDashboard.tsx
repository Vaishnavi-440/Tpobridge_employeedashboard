// import { useState, useRef, useMemo } from "react";
// import HiringRequestsPage from "./HiringRequestsPage";
// import CampusOutboundLinksPage from "./CampusOutboundLinksPage";
// import ProfileSettingPage from "./ProfileSettingPage";
// import {
//   LayoutDashboard, Link2, FileText, Briefcase, MessageSquare,
//   Building2, Users, ChevronRight, Upload, Plus,
//   X, Check, Edit3, AlertCircle, Zap, LogOut,
//   Bell, HelpCircle, ArrowLeft, Eye, Save, Search,
//   Filter, Download, TrendingUp, Clock, CheckCircle2,
//   XCircle, Mail, Phone, MapPin, ExternalLink, BarChart2,
//   RefreshCw, ChevronDown, Star, Award, Target, Inbox, GraduationCap,
//   Copy,
// } from "lucide-react";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
// } from "recharts";
// import JobPostWizard from "./JobPostWizard";
// import JobPostResponsesPage from "./JobPostResponsesPage";

// // Mini sparkline trend data for KPI cards
// const KPI_SPARKLINES: Record<string, { v: number }[]> = {
//   total: [{ v: 2 }, { v: 4 }, { v: 3 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 10 }],
//   shortlisted: [{ v: 0 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }, { v: 2 }, { v: 3 }],
//   confirmed: [{ v: 0 }, { v: 0 }, { v: 1 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }],
//   pending: [{ v: 4 }, { v: 4 }, { v: 5 }, { v: 4 }, { v: 3 }, { v: 4 }, { v: 3 }],
// };
// // ─── Types ───────────────────────────────────────────────────────────────────

// type DriveMode = "On-campus" | "Virtual" | "Hybrid";
// type EmploymentType = "Full-time" | "Internship" | "Part-time";
// type Step = 1 | 2 | 3 | 4;
// type Page = "campus-drive" | "drive-responses" | "dashboard" | "job-post" | "job-responses" | "outbound" | "profiles" | "hiring-requests";

// interface DriveDetails {
//   companyName: string;
//   driveName: string;
//   companyDescription: string;
//   driveMode: DriveMode;
//   responseDeadline: string;
//   logo: string | null;
// }

// interface Requirement {
//   id: string;
//   roleTitle: string;
//   employmentType: EmploymentType;
//   ctcStipend: string;
//   candidatesNeeded: string;
//   yearOfPassing: string[];
//   eligibleBranches: string[];
//   degreeTypes: string[];
//   minCGPA: string;
//   backlogs: string;
//   yearGapPolicy: string;
//   min10th: string;
//   min12th: string;
//   minDiploma: string;
//   jobDescription: string;
//   jdFileName: string | null;
// }

// const defaultRequirement = (): Requirement => ({
//   id: Math.random().toString(36).slice(2),
//   roleTitle: "",
//   employmentType: "Full-time",
//   ctcStipend: "",
//   candidatesNeeded: "",
//   yearOfPassing: ["2026"],
//   eligibleBranches: ["CSE", "IT", "ECE"],
//   degreeTypes: ["B.Tech"],
//   minCGPA: "No bar",
//   backlogs: "Allowed",
//   yearGapPolicy: "Allowed",
//   min10th: "No bar",
//   min12th: "No bar",
//   minDiploma: "No bar",
//   jobDescription: "",
//   jdFileName: null,
// });

// const ALL_BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "EEE", "Civil", "Chemical", "Biotech"];
// const ALL_DEGREES = ["B.Tech", "M.Tech", "B.E", "MCA", "MBA", "BCA", "B.Sc"];
// const PASSING_YEARS = ["2024", "2025", "2026", "2027", "2028"];

// // ─── Mock Data for Drive Link Responses ──────────────────────────────────────

// const MOCK_DRIVES = [
//   { id: "d1", name: "Software Engineer Drive – 2026", role: "Software Engineer", date: "25 Jun 2026", mode: "On-campus" },
//   { id: "d2", name: "Data Analyst Hiring – 2026", role: "Data Analyst", date: "10 Jul 2026", mode: "Virtual" },
//   { id: "d3", name: "Product Manager Campus Drive", role: "Product Manager", date: "5 Aug 2026", mode: "Hybrid" },
// ];

// type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";
// type DriveStage = "All Statuses" | "New" | "Email Sent" | "TPO Confirmed" | "Drive Date Locked" | "Drive Completed" | "Offers Made";

// const DRIVE_STAGES: DriveStage[] = ["All Statuses", "New", "Email Sent", "TPO Confirmed", "Drive Date Locked", "Drive Completed", "Offers Made"];

// const DRIVE_STAGE_CONFIG: Record<Exclude<DriveStage, "All Statuses">, { color: string; bg: string }> = {
//   "New":              { color: "#6b7280", bg: "#f3f4f6" },
//   "Email Sent":       { color: "#0369a1", bg: "#e0f2fe" },
//   "TPO Confirmed":    { color: "#2563eb", bg: "#dbeafe" },
//   "Drive Date Locked":{ color: "#d97706", bg: "#fef3c7" },
//   "Drive Completed":  { color: "#16a34a", bg: "#dcfce7" },
//   "Offers Made":      { color: "#1d4ed8", bg: "#dbeafe" },
// };

// interface CollegeResponse {
//   id: string;
//   college: string;
//   location: string;
//   tpoName: string;
//   tpoEmail: string;
//   tpoPhone: string;
//   studentsCount: number;
//   eligibleCount: number;
//   respondedOn: string;
//   status: ResponseStatus;
//   driveStage: Exclude<DriveStage, "All Statuses">;
//   rating: number;
//   naac: string;
//   website: string;
//   established: string;
//   totalFaculty: number;
//   avgPackage: string;
// }

// const MOCK_RESPONSES: CollegeResponse[] = [
//   { id: "r1", college: "IIT Bombay", location: "Mumbai, MH", tpoName: "Dr. Ramesh Iyer", tpoEmail: "tpo@iitb.ac.in", tpoPhone: "+91 98765 43210", studentsCount: 340, eligibleCount: 210, respondedOn: "12 Jun 2026", status: "Confirmed", driveStage: "Drive Date Locked", rating: 5, naac: "A++", website: "www.iitb.ac.in", established: "1958", totalFaculty: 620, avgPackage: "₹18 LPA" },
//   { id: "r2", college: "NIT Trichy", location: "Trichy, TN", tpoName: "Prof. Sunita Rao", tpoEmail: "placements@nitt.edu", tpoPhone: "+91 87654 32109", studentsCount: 280, eligibleCount: 185, respondedOn: "13 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.nitt.edu", established: "1964", totalFaculty: 380, avgPackage: "₹12 LPA" },
//   { id: "r3", college: "BITS Pilani", location: "Pilani, RJ", tpoName: "Mr. Anil Kumar", tpoEmail: "tpo@bits.ac.in", tpoPhone: "+91 76543 21098", studentsCount: 310, eligibleCount: 240, respondedOn: "14 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.bits-pilani.ac.in", established: "1964", totalFaculty: 450, avgPackage: "₹14 LPA" },
//   { id: "r4", college: "VIT Vellore", location: "Vellore, TN", tpoName: "Dr. Meera Nair", tpoEmail: "placements@vit.ac.in", tpoPhone: "+91 65432 10987", studentsCount: 520, eligibleCount: 380, respondedOn: "14 Jun 2026", status: "Confirmed", driveStage: "Offers Made", rating: 4, naac: "A+", website: "www.vit.ac.in", established: "1984", totalFaculty: 790, avgPackage: "₹9 LPA" },
//   { id: "r5", college: "SRM Institute", location: "Chennai, TN", tpoName: "Ms. Priya Das", tpoEmail: "tpo@srmist.edu.in", tpoPhone: "+91 54321 09876", studentsCount: 460, eligibleCount: 290, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A+", website: "www.srmist.edu.in", established: "1985", totalFaculty: 600, avgPackage: "₹8 LPA" },
//   { id: "r6", college: "Manipal Institute", location: "Manipal, KA", tpoName: "Mr. Suresh Bhat", tpoEmail: "placement@manipal.edu", tpoPhone: "+91 43210 98765", studentsCount: 390, eligibleCount: 245, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A", website: "www.manipal.edu", established: "1953", totalFaculty: 540, avgPackage: "₹7.5 LPA" },
//   { id: "r7", college: "PSG Tech", location: "Coimbatore, TN", tpoName: "Dr. Kavitha S", tpoEmail: "tpo@psgtech.edu", tpoPhone: "+91 32109 87654", studentsCount: 220, eligibleCount: 160, respondedOn: "16 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 3, naac: "A", website: "www.psgtech.edu", established: "1951", totalFaculty: 290, avgPackage: "₹6 LPA" },
//   { id: "r8", college: "Amrita University", location: "Coimbatore, TN", tpoName: "Prof. Deepak Nair", tpoEmail: "placements@amrita.edu", tpoPhone: "+91 21098 76543", studentsCount: 175, eligibleCount: 110, respondedOn: "16 Jun 2026", status: "Rejected", driveStage: "New", rating: 3, naac: "A+", website: "www.amrita.edu", established: "1994", totalFaculty: 310, avgPackage: "₹5.5 LPA" },
//   { id: "r9", college: "Thapar Institute", location: "Patiala, PB", tpoName: "Ms. Ritu Sharma", tpoEmail: "tpo@thapar.edu", tpoPhone: "+91 10987 65432", studentsCount: 198, eligibleCount: 145, respondedOn: "17 Jun 2026", status: "Withdrawn", driveStage: "New", rating: 4, naac: "A", website: "www.thapar.edu", established: "1956", totalFaculty: 350, avgPackage: "₹8 LPA" },
//   { id: "r10", college: "Jadavpur University", location: "Kolkata, WB", tpoName: "Dr. Souvik Sen", tpoEmail: "placement@jadavpur.edu", tpoPhone: "+91 98765 12345", studentsCount: 265, eligibleCount: 190, respondedOn: "17 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 5, naac: "A+", website: "www.jadavpur.edu", established: "1955", totalFaculty: 410, avgPackage: "₹9.5 LPA" },
// ];

// const CHART_DATA = [
//   { day: "Jun 10", responses: 2 },
//   { day: "Jun 11", responses: 5 },
//   { day: "Jun 12", responses: 8 },
//   { day: "Jun 13", responses: 12 },
//   { day: "Jun 14", responses: 18 },
//   { day: "Jun 15", responses: 22 },
//   { day: "Jun 16", responses: 28 },
//   { day: "Jun 17", responses: 31 },
// ];

// const BRANCH_DATA = [
//   { name: "CSE", value: 38 },
//   { name: "IT", value: 22 },
//   { name: "ECE", value: 18 },
//   { name: "Mechanical", value: 12 },
//   { name: "Others", value: 10 },
// ];
// const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

// const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
//   Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
//   Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} /> },
//   Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} /> },
//   Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} /> },
//   Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} /> },
// };

// // ─── Mock Created Campus Drive Links ─────────────────────────────────────────

// const MOCK_CREATED_LINKS = [
//   {
//     id: 1,
//     company: "TechCorp Solutions",
//     role: "Software Engineer",
//     status: "Active",
//     createdOn: "Created (5) : Jun 12, 2026",
//     responses: 12,
//     url: "https://tpo.app/campus/techcorp-swe-2026",
//     avatar: "T",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 2,
//     company: "Infosys Limited",
//     role: "System Analyst",
//     status: "Active",
//     createdOn: "Created (5) : May 14, 2026",
//     responses: 45,
//     url: "https://tpo.app/campus/infosys-sa-2026",
//     avatar: "I",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 3,
//     company: "Wipro Technologies",
//     role: "Data Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Apr 20, 2026",
//     responses: 31,
//     url: "https://tpo.app/campus/wipro-da-2026",
//     avatar: "W",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 4,
//     company: "Accenture India",
//     role: "Business Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Mar 28, 2026",
//     responses: 78,
//     url: "https://tpo.app/campus/accenture-ba-2026",
//     avatar: "A",
//     avatarBg: "from-cyan-500 to-cyan-700",
//   },
//   {
//     id: 5,
//     company: "Tata Consultancy Services",
//     role: "Frontend Developer",
//     status: "Active",
//     createdOn: "Created (5) : Feb 01, 2026",
//     responses: 95,
//     url: "https://tpo.app/campus/tcs-fe-2026",
//     avatar: "T",
//     avatarBg: "from-teal-500 to-teal-700",
//   },
// ];

// // ─── My Created Links Modal ───────────────────────────────────────────────────

// function MyCreatedLinksModal({ onClose }: { onClose: () => void }) {
//   const [activeTab, setActiveTab] = useState(0);
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden"
//         style={{ maxHeight: "85vh" }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="px-6 pt-6 pb-4 flex items-start justify-between">
//           <div>
//             <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
//             <p className="text-sm text-gray-500 mt-0.5">
//               View and share your previously generated campus drive links.
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition ml-4 flex-shrink-0"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="px-6 flex gap-4 border-b border-gray-100">
//           {["All", "Active", "Expired"].map((tab, i) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(i)}
//               className={`pb-3 text-sm font-semibold border-b-2 transition ${
//                 activeTab === i
//                   ? "border-blue-600 text-blue-700"
//                   : "border-transparent text-gray-400 hover:text-gray-600"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* List */}
//         <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 190px)" }}>
//           {MOCK_CREATED_LINKS.map((link) => (
//             <div
//               key={link.id}
//               className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
//             >
//               {/* Top row */}
//               <div className="flex items-center gap-3 mb-1">
//                 <div
//                   className={`w-9 h-9 rounded-xl bg-gradient-to-br ${link.avatarBg} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
//                 >
//                   {link.avatar}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <span className="font-bold text-gray-900 text-sm">{link.company}</span>
//                     <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
//                     <span className="text-xs text-green-600 font-medium">{link.status}</span>
//                   </div>
//                   <div className="text-xs text-gray-500 mt-0.5">
//                     {link.role} · {link.createdOn}
//                   </div>
//                 </div>
//                 {/* Actions */}
//                 <div className="flex gap-2 flex-shrink-0">
//                   <button
//                     onClick={() => navigator.clipboard?.writeText(link.url)}
//                     className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold inline-flex items-center gap-1.5 transition"
//                   >
//                     <Copy size={12} /> Copy Link
//                   </button>
//                   <button
//                     className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
//                     style={{ background: "linear-gradient(135deg,#2563eb,#9333ea)" }}
//                   >
//                     <ExternalLink size={12} /> Manage Link
//                   </button>
//                 </div>
//               </div>
//               {/* URL */}
//               <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{link.url}</div>
//               {/* Responses */}
//               <div className="ml-12 mt-0.5 text-[11px] text-gray-500">
//                 <span className="font-semibold text-blue-600">{link.responses}</span> responses
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
//           <span className="text-xs text-gray-400">
//             Showing {MOCK_CREATED_LINKS.length} of {MOCK_CREATED_LINKS.length} links
//           </span>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── College Detail Modal ─────────────────────────────────────────────────────

// function CollegeDetailModal({ row, onClose }: { row: CollegeResponse; onClose: () => void }) {
//   const s = STATUS_CONFIG[row.status];
//   const stageConf = DRIVE_STAGE_CONFIG[row.driveStage];
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}>
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
//         {/* Header banner */}
//         <div className="relative px-6 pt-5 pb-6" style={{ background: `linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)` }}>
//           <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
//             <X size={14} className="text-white" />
//           </button>
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-xl border-4 border-white shadow-lg flex items-center justify-center overflow-hidden bg-white shrink-0 relative">
//               <img
//                 src={`https://www.google.com/s2/favicons?domain=${row.website.replace(/^www\./, "")}&sz=128`}
//                 alt={`${row.college} logo`}
//                 className="w-full h-full object-contain p-1 bg-white"
//                 onError={(e) => {
//                   const t = e.currentTarget;
//                   t.style.display = "none";
//                   (t.nextElementSibling as HTMLElement)!.style.display = "flex";
//                 }}
//               />
//               <span className="absolute inset-0 hidden items-center justify-center text-white font-bold" style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 45%)` }}>
//                 <GraduationCap size={28} />
//               </span>
//             </div>
//             <div className="min-w-0">
//               <div className="text-white font-bold text-2xl leading-tight truncate drop-shadow">{row.college}</div>
//               <div className="flex items-center gap-1.5 text-white/85 text-xs mt-1.5">
//                 <MapPin size={11} /> {row.location}
//                 <span className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium ml-1">NAAC {row.naac}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="pt-12 px-6 pb-6">
//           <div className="flex items-center gap-2 mb-5">
//             <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: s.bg, color: s.color }}>
//               {s.icon} {row.status}
//             </span>
//             <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: stageConf.bg, color: stageConf.color }}>
//               {row.driveStage}
//             </span>
//             <div className="ml-auto flex gap-0.5">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-3 mb-5">
//             {[
//               { label: "Established", value: row.established },
//               { label: "Total Faculty", value: row.totalFaculty },
//               { label: "Avg Package", value: row.avgPackage },
//               { label: "Total Students", value: row.studentsCount },
//               { label: "Eligible Students", value: row.eligibleCount },
//               { label: "Eligible %", value: `${Math.round((row.eligibleCount / row.studentsCount) * 100)}%` },
//             ].map(({ label, value }) => (
//               <div key={label} className="bg-gray-50 rounded-xl p-3 border border-border">
//                 <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">{label}</div>
//                 <div className="text-sm font-bold text-foreground">{value}</div>
//               </div>
//             ))}
//           </div>

//           <div className="rounded-xl border-2 overflow-hidden mb-5" style={{ borderColor: "#0d9488" }}>
//             <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#0d9488" }}>
//               <Users size={13} className="text-white" />
//               <span className="text-white text-xs font-semibold tracking-wide uppercase">TPO Contact Details</span>
//             </div>
//             <div className="grid grid-cols-3 gap-0 bg-teal-50">
//               {[
//                 { icon: <Users size={13} />, label: "Name", value: row.tpoName },
//                 { icon: <Mail size={13} />, label: "Email", value: row.tpoEmail },
//                 { icon: <Phone size={13} />, label: "Phone", value: row.tpoPhone },
//               ].map(({ icon, label, value }) => (
//                 <div key={label} className="px-4 py-3 border-r border-teal-200 last:border-r-0">
//                   <div className="flex items-center gap-1.5 text-teal-700 text-[10px] font-semibold uppercase mb-1">
//                     <span style={{ color: "#0d9488" }}>{icon}</span>{label}
//                   </div>
//                   <div className="text-xs font-semibold text-teal-900">{value}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center justify-between">
//             <a href={`https://${row.website}`} target="_blank" rel="noreferrer"
//               className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium">
//               <ExternalLink size={13} /> {row.website}
//             </a>
//             <div className="flex gap-2">
//               <a href={`mailto:${row.tpoEmail}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-teal-300 text-teal-700 bg-teal-50 text-xs font-semibold hover:bg-teal-100 transition-all">
//                 <Mail size={13} /> Send Email
//               </a>
//               <a href={`tel:${row.tpoPhone}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}>
//                 <Phone size={13} /> Call TPO
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Drive Link Responses Page ────────────────────────────────────────────────

// function DriveResponsesPage({ onCreateDrive }: { onCreateDrive: () => void }) {
//   const [selectedDrive, setSelectedDrive] = useState(MOCK_DRIVES[0]);
//   const [activeTab, setActiveTab] = useState<"All" | ResponseStatus>("All");
//   const [driveStageFilter, setDriveStageFilter] = useState<DriveStage>("All Statuses");
//   const [stageDropdownOpen, setStageDropdownOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [driveDropdown, setDriveDropdown] = useState(false);
//   const [expandedRow, setExpandedRow] = useState<string | null>(null);
//   const [detailRow, setDetailRow] = useState<CollegeResponse | null>(null);
//   const [contactRow, setContactRow] = useState<{ row: CollegeResponse; type: "email" | "phone" } | null>(null);

//   const filtered = useMemo(() => {
//     return MOCK_RESPONSES.filter((r) => {
//       const matchTab = activeTab === "All" || r.status === activeTab;
//       const matchStage = driveStageFilter === "All Statuses" || r.driveStage === driveStageFilter;
//       const matchSearch = r.college.toLowerCase().includes(search.toLowerCase()) ||
//         r.tpoName.toLowerCase().includes(search.toLowerCase());
//       return matchTab && matchStage && matchSearch;
//     });
//   }, [activeTab, driveStageFilter, search]);

//   const counts = useMemo(() => ({
//     total: MOCK_RESPONSES.length,
//     confirmed: MOCK_RESPONSES.filter(r => r.status === "Confirmed").length,
//     shortlisted: MOCK_RESPONSES.filter(r => r.status === "Shortlisted").length,
//     pending: MOCK_RESPONSES.filter(r => r.status === "Pending").length,
//     rejected: MOCK_RESPONSES.filter(r => r.status === "Rejected").length,
//   }), []);

//   const tabs: Array<"All" | ResponseStatus> = ["All", "Shortlisted", "Confirmed", "Pending", "Rejected", "Withdrawn"];

//   return (
//     <div className="px-6 py-5 space-y-5">
//       {detailRow && <CollegeDetailModal row={detailRow} onClose={() => setDetailRow(null)} />}

//       {contactRow && (
//         <div className="fixed bottom-6 right-6 z-40 bg-white rounded-2xl shadow-2xl border-2 w-72 overflow-hidden"
//           style={{ borderColor: "#0d9488" }}>
//           <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "#0d9488" }}>
//             <div className="flex items-center gap-2 text-white text-xs font-semibold">
//               {contactRow.type === "email" ? <Mail size={13} /> : <Phone size={13} />}
//               {contactRow.type === "email" ? "Email TPO" : "Call TPO"}
//             </div>
//             <button onClick={() => setContactRow(null)}><X size={13} className="text-white/80 hover:text-white" /></button>
//           </div>
//           <div className="p-4 bg-teal-50">
//             <div className="text-xs font-bold text-teal-900 mb-0.5">{contactRow.row.tpoName}</div>
//             <div className="text-xs text-teal-700 mb-1">{contactRow.row.college}</div>
//             <div className="flex items-center gap-2 mt-3">
//               <div className="flex-1 px-3 py-2 rounded-lg bg-white border border-teal-200 text-xs font-semibold text-teal-800">
//                 {contactRow.type === "email" ? contactRow.row.tpoEmail : contactRow.row.tpoPhone}
//               </div>
//               <a href={contactRow.type === "email" ? `mailto:${contactRow.row.tpoEmail}` : `tel:${contactRow.row.tpoPhone}`}
//                 className="px-3 py-2 rounded-lg text-white text-xs font-semibold flex items-center gap-1"
//                 style={{ background: "#0d9488" }}>
//                 {contactRow.type === "email" ? <Mail size={12} /> : <Phone size={12} />}
//                 {contactRow.type === "email" ? "Open" : "Dial"}
//               </a>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="flex items-start justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Drive Link Responses</h1>
//           <p className="text-sm text-muted-foreground mt-0.5">Track and manage college responses to your campus drives</p>
//         </div>
//         <button
//           onClick={onCreateDrive}
//           className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//           style={{ background: "#2563eb" }}
//         >
//           <Plus size={15} /> New Drive
//         </button>
//       </div>

//       <div className="relative">
//         <button
//           onClick={() => setDriveDropdown(!driveDropdown)}
//           className="flex items-center gap-3 bg-white rounded-xl border border-border px-4 py-3 shadow-sm hover:border-blue-300 transition-all"
//         >
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Target size={15} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-left">
//             <div className="text-sm font-semibold text-foreground">{selectedDrive.name}</div>
//             <div className="text-[11px] text-muted-foreground">{selectedDrive.role} · {selectedDrive.mode} · Deadline {selectedDrive.date}</div>
//           </div>
//           <ChevronDown size={15} className={`ml-8 text-muted-foreground transition-transform ${driveDropdown ? "rotate-180" : ""}`} />
//         </button>
//         {driveDropdown && (
//           <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-border shadow-lg z-20 w-96">
//             {MOCK_DRIVES.map((d) => (
//               <button
//                 key={d.id}
//                 onClick={() => { setSelectedDrive(d); setDriveDropdown(false); }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all first:rounded-t-xl last:rounded-b-xl ${selectedDrive.id === d.id ? "bg-blue-50" : ""}`}
//               >
//                 <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//                   <Target size={13} style={{ color: "#2563eb" }} />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-sm font-medium text-foreground">{d.name}</div>
//                   <div className="text-[11px] text-muted-foreground">{d.role} · {d.mode}</div>
//                 </div>
//                 {selectedDrive.id === d.id && <Check size={14} className="ml-auto" style={{ color: "#2563eb" }} />}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
// <div className="grid grid-cols-4 gap-4">
//         {[
//           { label: "Total Responses", value: counts.total, icon: Inbox, color: "#2563eb", bg: "#dbeafe", delta: "+8 today", spark: KPI_SPARKLINES.total },
//           { label: "Shortlisted", value: counts.shortlisted, icon: Star, color: "#1d4ed8", bg: "#dbeafe", delta: "3 this week", spark: KPI_SPARKLINES.shortlisted },
//           { label: "Confirmed", value: counts.confirmed, icon: CheckCircle2, color: "#16a34a", bg: "#dcfce7", delta: "Ready to drive", spark: KPI_SPARKLINES.confirmed },
//           { label: "Pending Review", value: counts.pending, icon: Clock, color: "#d97706", bg: "#fef3c7", delta: "Needs action", spark: KPI_SPARKLINES.pending },
//         ].map((stat) => (
//           <div key={stat.label} className="bg-white rounded-xl p-5 border border-border shadow-sm">
//             <div className="flex items-start justify-between mb-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
//                 <stat.icon size={18} style={{ color: stat.color }} />
//               </div>
//               <div className="w-20 h-8">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={stat.spark}>
//                     <Line type="monotone" dataKey="v" stroke={stat.color} strokeWidth={2} dot={false} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//             <div className="text-3xl font-bold text-foreground mb-0.5">{stat.value}</div>
//             <div className="flex items-center justify-between">
//               <div className="text-xs text-muted-foreground">{stat.label}</div>
//               <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: stat.bg, color: stat.color }}>
//                 {stat.delta}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-[1fr_280px] gap-4">
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <div className="text-sm font-semibold text-foreground">Response Activity</div>
//               <div className="text-xs text-muted-foreground">Colleges responding over time</div>
//             </div>
//             <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
//               <TrendingUp size={12} /> +31% this week
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={160}>
//             <BarChart data={CHART_DATA} barSize={24}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
//               <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <Tooltip contentStyle={{ border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }} cursor={{ fill: "#eff6ff" }} />
//               <Bar dataKey="responses" fill="#2563eb" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="text-sm font-semibold text-foreground mb-1">Branch Distribution</div>
//           <div className="text-xs text-muted-foreground mb-3">Eligible students by branch</div>
//           <ResponsiveContainer width="100%" height={120}>
//             <PieChart>
//               <Pie data={BRANCH_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
//                 {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
//               </Pie>
//               <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
//             </PieChart>
//           </ResponsiveContainer>
//           <div className="space-y-1 mt-1">
//             {BRANCH_DATA.map((b, i) => (
//               <div key={b.name} className="flex items-center justify-between text-[10px]">
//                 <div className="flex items-center gap-1.5">
//                   <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
//                   <span className="text-muted-foreground">{b.name}</span>
//                 </div>
//                 <span className="font-semibold text-foreground">{b.value}%</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
//         <div className="px-5 pt-5 pb-3 border-b border-border">
//           <div className="flex items-center justify-between mb-3">
//             <div className="text-sm font-semibold text-foreground">College Responses</div>
//             <div className="flex items-center gap-2">
//               <div className="relative">
//                 <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search colleges..."
//                   className="pl-8 pr-3 py-1.5 rounded-lg border border-border text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-44"
//                 />
//               </div>
//               <div className="relative">
//                 <button
//                   onClick={() => setStageDropdownOpen(!stageDropdownOpen)}
//                   className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
//                   style={driveStageFilter !== "All Statuses"
//                     ? { borderColor: "#2563eb", background: "#dbeafe", color: "#2563eb" }
//                     : { borderColor: "#e5e7eb", color: "#6b7280" }}
//                 >
//                   {driveStageFilter} <ChevronDown size={11} className={stageDropdownOpen ? "rotate-180" : ""} />
//                 </button>
//                 {stageDropdownOpen && (
//                   <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-border shadow-xl z-30 w-48 py-1 overflow-hidden">
//                     {DRIVE_STAGES.map((stage) => (
//                       <button key={stage} onClick={() => { setDriveStageFilter(stage); setStageDropdownOpen(false); }}
//                         className={`w-full flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 transition-all ${driveStageFilter === stage ? "font-semibold" : ""}`}>
//                         <span>{stage}</span>
//                         {stage !== "All Statuses" && (
//                           <span className="w-2 h-2 rounded-full" style={{ background: DRIVE_STAGE_CONFIG[stage].color }} />
//                         )}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//               <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-blue-300 hover:text-blue-600 transition-all">
//                 <Download size={12} /> Export All
//               </button>
//             </div>
//           </div>
//           <div className="flex gap-1">
//             {tabs.map((tab) => {
//               const count = tab === "All" ? counts.total : MOCK_RESPONSES.filter(r => r.status === tab).length;
//               return (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${activeTab === tab ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                   style={activeTab === tab ? { background: "#2563eb" } : {}}
//                 >
//                   {tab}
//                   <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === tab ? "bg-white/20 text-white" : "bg-gray-100 text-muted-foreground"}`}>{count}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {filtered.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-16">
//             <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
//               <Inbox size={24} style={{ color: "#2563eb" }} />
//             </div>
//             <div className="text-sm font-semibold text-foreground mb-1">No colleges in this category</div>
//             <div className="text-xs text-muted-foreground">Try adjusting your filters or search query</div>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="border-b border-border bg-gray-50/60">
//                   {["College", "TPO Contact", "Students", "Eligible", "Responded On", "Status", "Actions"].map((h) => (
//                     <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filtered.map((row) => {
//                   const s = STATUS_CONFIG[row.status];
//                   const expanded = expandedRow === row.id;
//                   return (
//                     <>
//                       <tr
//                         key={row.id}
//                         onClick={() => setExpandedRow(expanded ? null : row.id)}
//                         className="border-b border-border hover:bg-blue-50/30 cursor-pointer transition-all"
//                       >
//                         <td className="px-5 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
//                               style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 55%)` }}>
//                               {row.college.slice(0, 2).toUpperCase()}
//                             </div>
//                             <div>
//                               <div className="font-semibold text-foreground text-xs">{row.college}</div>
//                               <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
//                                 <MapPin size={9} /> {row.location}
//                                 <span className="ml-1 px-1 py-0.5 rounded bg-gray-100 font-medium">NAAC {row.naac}</span>
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-medium text-foreground">{row.tpoName}</div>
//                           <div className="text-[10px] text-muted-foreground mt-0.5">{row.tpoEmail}</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.studentsCount}</div>
//                           <div className="text-[10px] text-muted-foreground">total</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.eligibleCount}</div>
//                           <div className="w-20 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
//                             <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#2563eb" }} />
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5 text-muted-foreground">{row.respondedOn}</td>
//                         <td className="px-5 py-3.5">
//                           <span className="flex items-center gap-1 w-fit px-2 py-1 rounded-full text-[11px] font-medium"
//                             style={{ background: s.bg, color: s.color }}>
//                             {s.icon} {row.status}
//                           </span>
//                         </td>
//                         <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
//                           <div className="flex items-center gap-1">
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "email" ? null : { row, type: "email" })}
//                               className="p-1.5 rounded-lg transition-all" title="Email TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "email" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Mail size={13} />
//                             </button>
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "phone" ? null : { row, type: "phone" })}
//                               className="p-1.5 rounded-lg transition-all" title="Call TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "phone" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Phone size={13} />
//                             </button>
//                             <button onClick={() => setDetailRow(row)}
//                               className="p-1.5 rounded-lg hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-all" title="View College Profile">
//                               <ExternalLink size={13} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                       {expanded && (
//                         <tr key={`${row.id}-exp`}>
//                           <td colSpan={7} className="px-0 py-0">
//                             <div className="border-b-2 border-teal-200" style={{ background: "linear-gradient(to right, #f0fdfa, #e6fffa)" }}>
//                               <div className="flex items-center gap-2 px-5 py-2 border-b border-teal-100" style={{ background: "#0d9488" }}>
//                                 <Users size={11} className="text-white" />
//                                 <span className="text-white text-[10px] font-bold uppercase tracking-widest">Additional Details — {row.college}</span>
//                               </div>
//                               <div className="px-5 py-4 grid grid-cols-5 gap-4 items-center">
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>TPO Phone</div>
//                                   <div className="text-xs font-semibold flex items-center gap-1.5 text-teal-900">
//                                     <Phone size={11} style={{ color: "#0d9488" }} /> {row.tpoPhone}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Eligible %</div>
//                                   <div className="text-xs font-semibold text-teal-900">{Math.round((row.eligibleCount / row.studentsCount) * 100)}% of total</div>
//                                   <div className="w-24 h-1.5 rounded-full mt-1.5 overflow-hidden bg-teal-100">
//                                     <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#0d9488" }} />
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Drive Stage</div>
//                                   <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
//                                     style={{ background: DRIVE_STAGE_CONFIG[row.driveStage].bg, color: DRIVE_STAGE_CONFIG[row.driveStage].color }}>
//                                     {row.driveStage}
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>College Rating</div>
//                                   <div className="flex gap-0.5">
//                                     {Array.from({ length: 5 }).map((_, i) => (
//                                       <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//                                     ))}
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center gap-2">
//                                   {row.status === "Pending" && (
//                                     <>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#2563eb" }}>Shortlist</button>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50">Reject</button>
//                                     </>
//                                   )}
//                                   {row.status === "Shortlisted" && (
//                                     <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#16a34a" }}>Confirm</button>
//                                   )}
//                                   <button onClick={() => setDetailRow(row)}
//                                     className="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all"
//                                     style={{ borderColor: "#0d9488", color: "#0d9488" }}>
//                                     <ExternalLink size={11} /> Full Profile
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}

//         <div className="px-5 py-3 border-t border-border flex items-center justify-between">
//           <span className="text-xs text-muted-foreground">Showing {filtered.length} of {MOCK_RESPONSES.length} colleges</span>
//           <div className="flex items-center gap-1">
//             {[1, 2, 3].map(p => (
//               <button key={p} className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${p === 1 ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                 style={p === 1 ? { background: "#2563eb" } : {}}>{p}</button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Sidebar ─────────────────────────────────────────────────────────────────

// function Sidebar({ activePage, setActivePage }: { activePage: Page; setActivePage: (v: Page) => void }) {
//   const nav = [
//     { section: "OVERVIEW", items: [{ id: "dashboard" as Page, icon: LayoutDashboard, label: "Dashboard" }] },
//     {
//       section: "TALENT SEARCH",
//       items: [
//         { id: "campus-drive" as Page, icon: Link2, label: "Campus Drive Link" },
//         { id: "drive-responses" as Page, icon: FileText, label: "Drive Link Responses" },
//         { id: "job-post" as Page, icon: Briefcase, label: "Job Post Link" },
//         { id: "job-responses" as Page, icon: MessageSquare, label: "Job Post Responses" },
//       ],
//     },
//     {
//       section: "COLLEGE CONNECT",
//       items: [
//         { id: "outbound" as Page, icon: Building2, label: "College Outbound Links" },
//         { id: "profiles" as Page, icon: Users, label: "College Profiles" },
//         { id: "hiring-requests" as Page, icon: MessageSquare, label: "Hiring Requests" },
//       ],
//     },
//   ];

//   return (
//     <aside className="w-60 flex-shrink-0 flex flex-col h-full relative overflow-hidden"
//       style={{ background: "linear-gradient(180deg, #1e3a8a 0%, #1e3a8a 40%, #1e40af 100%)" }}>
//       <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
//         style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }} />
//       <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full opacity-30 blur-3xl"
//         style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 70%)" }} />
//       <div className="relative px-5 py-4 border-b border-white/10">
//         <div className="flex items-center gap-2.5">
//           <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 ring-1 ring-white/20"
//             style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}>
//             <Zap size={18} className="text-white drop-shadow" />
//           </div>
//           <div>
//             <div className="text-white font-bold text-sm leading-tight tracking-tight">TPObridge</div>
//             <div className="text-white/50 text-[10px]">Campus Placements Platform</div>
//           </div>
//         </div>
//       </div>
//       <nav className="relative flex-1 overflow-y-auto py-3 px-2">
//         {nav.map((group) => (
//           <div key={group.section} className="mb-4">
//             <div className="px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40 uppercase mb-1">{group.section}</div>
//             {group.items.map((item) => {
//               const active = activePage === item.id;
//               return (
//                 <button key={item.id} onClick={() => setActivePage(item.id)}
//                   className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all mb-0.5 relative ${active ? "text-white font-medium shadow-lg shadow-blue-900/40" : "text-white/55 hover:text-white hover:bg-white/5 hover:translate-x-0.5"}`}
//                   style={active ? { background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)" } : {}}>
//                   {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-white/80" />}
//                   <item.icon size={15} className={active ? "" : "group-hover:scale-110 transition-transform"} />
//                   <span>{item.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         ))}
//       </nav>
//       <div className="relative mx-3 mb-3 rounded-xl p-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.25), rgba(236,72,153,0.15))" }}>
//         <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/90 tracking-wider mb-1">
//           <Star size={11} className="text-yellow-300" /> PRO TIP
//         </div>
//         <div className="text-[11px] text-white/70 leading-snug">Launch a drive in &lt;2 min. Use templates from the Messages step.</div>
//       </div>
//       <div className="relative px-2 pb-4 border-t border-white/10 pt-3">
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all mb-1">
//           <HelpCircle size={14} /> Need Help? Guides &amp; FAQs
//         </button>
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all">
//           <LogOut size={14} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }

// // ─── Top Header ──────────────────────────────────────────────────────────────

// function Header() {
//   return (
//     <header className="h-14 flex items-center justify-between px-6 bg-white/80 backdrop-blur-xl border-b border-border relative z-10">
//       <div className="flex items-center gap-3">
//         <button className="text-muted-foreground hover:text-foreground transition-colors">
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//             <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
//           </svg>
//         </button>
//         <span className="font-semibold text-foreground text-sm">Recruiter Portal</span>
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
//           style={{ background: "linear-gradient(90deg, #2563eb, #9333ea)" }}>EMPLOYER</span>
//         <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
//           <Award size={12} /> Top 5% recruiter this month
//         </div>
//       </div>
//       <div className="flex items-center gap-3">
//         <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-200 shadow-sm" style={{ background: "linear-gradient(90deg,#dcfce7,#bbf7d0)", color: "#15803d" }}>
//           <Check size={12} strokeWidth={3} /> KYC VERIFIED
//         </div>
//         <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
//           <Bell size={16} />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
//         </button>
//         <div className="flex items-center gap-2 pl-3 border-l border-border">
//           <div className="text-right">
//             <div className="text-xs font-semibold text-foreground">New Recruiter</div>
//             <div className="text-[10px] text-muted-foreground">srikanth.anisam@tpobridge.com</div>
//           </div>
//           <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white"
//             style={{ background: "linear-gradient(135deg, #2563eb, #9333ea)" }}>S</div>
//         </div>
//       </div>
//     </header>
//   );
// }

// // ─── Hero Stats Banner ───────────────────────────────────────────────────────

// function HeroStatsBanner() {
//   const stats = [
//     { label: "Active Drives", value: "12", delta: "+3 this week", icon: Target, from: "#2563eb", to: "#3b82f6" },
//     { label: "Applicants", value: "1,284", delta: "+182 today", icon: Users, from: "#9333ea", to: "#3b82f6" },
//     { label: "Offers Made", value: "96", delta: "+11 this week", icon: Award, from: "#f59e0b", to: "#ef4444" },
//     { label: "Success Rate", value: "87%", delta: "▲ 4.2%", icon: TrendingUp, from: "#10b981", to: "#06b6d4" },
//   ];
//   return (
//     <div className="relative mx-6 mt-5 mb-1 rounded-2xl overflow-hidden border border-white/40 shadow-xl"
//       style={{ background: "linear-gradient(120deg,#1e3a8a 0%,#1e3a8a 45%,#1e40af 100%)" }}>
//       <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #2563eb 0%, transparent 40%), radial-gradient(circle at 80% 60%, #9333ea 0%, transparent 45%)" }} />
//       <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
//       <div className="relative px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
//         <div className="max-w-xl">
//           <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/90 text-[11px] font-semibold tracking-wide mb-2">
//             <Zap size={11} className="text-yellow-300" /> RECRUITER DASHBOARD
//           </div>
//           <h1 className="text-white text-2xl font-bold tracking-tight">Hire smarter from 500+ campuses</h1>
//           <p className="text-white/70 text-sm mt-1">Launch drives, manage TPO conversations, and track every offer — all in one place.</p>
//         </div>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:min-w-[560px]">
//           {stats.map((s) => (
//             <div key={s.label} className="group relative rounded-xl p-3 bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-all hover:-translate-y-0.5">
//               <div className="flex items-center justify-between mb-1.5">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
//                   style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}>
//                   <s.icon size={15} className="text-white" />
//                 </div>
//                 <span className="text-[10px] text-white/70 font-medium">{s.delta}</span>
//               </div>
//               <div className="text-white text-xl font-bold leading-none">{s.value}</div>
//               <div className="text-white/60 text-[11px] mt-1">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step Progress Bar ────────────────────────────────────────────────────────

// function StepBar({ step }: { step: Step }) {
//   const steps = [
//     { n: 1, label: "Drive Details" },
//     { n: 2, label: "Requirements" },
//     { n: 3, label: "Messages" },
//     { n: 4, label: "Drive Summary" },
//   ];
//   return (
//     <div className="flex items-center w-full bg-white rounded-xl border border-border px-6 py-3 shadow-sm">
//       {steps.map((s, i) => {
//         const done = step > s.n;
//         const active = step === s.n;
//         return (
//           <div key={s.n} className="flex items-center flex-1 last:flex-none">
//             <div className="flex items-center gap-2">
//               <span
//                 className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border-2 transition-all ${
//                   done ? "border-green-500 bg-green-500 text-white"
//                   : active ? "text-white border-transparent"
//                   : "border-gray-300 bg-white text-gray-400"
//                 }`}
//                 style={active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//               >
//                 {done ? <Check size={11} strokeWidth={3} /> : s.n}
//               </span>
//               <span className={`text-sm whitespace-nowrap ${done ? "text-green-600 font-medium" : active ? "text-gray-900 font-semibold" : "text-gray-400 font-medium"}`}>
//                 {s.label}
//               </span>
//             </div>
//             {i < steps.length - 1 && (
//               <div className="flex-1 h-px mx-3 min-w-[20px]" style={{ background: done ? "#22c55e" : "#e5e7eb" }} />
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Live Preview Panel (Steps 2 & 3 only) ───────────────────────────────────

// function LivePreview({ step, drive, requirements }: { step: Step; drive: DriveDetails; requirements: Requirement[] }) {
//   const req = requirements[0];
//   if (step === 2) {
//     return (
//       <div className="w-64 flex-shrink-0">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">THIS IS HOW TPOs WILL SEE IT</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border">
//             <div className="flex items-center gap-1.5 mb-2">
//               <div className="w-6 h-6 rounded bg-gray-200" />
//               <div>
//                 <div className="text-xs font-semibold">{req?.roleTitle || "Software Engineer"}</div>
//                 <div className="flex gap-1 mt-0.5">
//                   <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-100 text-blue-700">{req?.employmentType || "Full-time"}</span>
//                   <span className="px-1.5 py-0.5 rounded text-[9px] text-muted-foreground border border-border">{req?.yearOfPassing[0] || "2026"}</span>
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-1 text-[10px]">
//               {[["Job Type", req?.employmentType || "Full-time"], ["CTC / Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"]].map(([label, val]) => (
//                 <div key={label} className="flex justify-between">
//                   <span className="text-muted-foreground">{label}</span>
//                   <span className="font-medium">{val}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-2 pt-2 border-t border-border">
//               <div className="text-[9px] text-muted-foreground mb-1">Eligible Branches ({req?.eligibleBranches.length || 4})</div>
//               <div className="flex flex-wrap gap-1">
//                 {(req?.eligibleBranches || ["CSE", "IT", "ECE", "Mechanical"]).slice(0, 4).map(b => (
//                   <span key={b} className="flex items-center gap-1 text-[9px] text-foreground">
//                     <span className="w-1.5 h-1.5 rounded-full bg-green-400" />{b}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="mt-3 p-2 rounded-lg" style={{ background: "#dbeafe" }}>
//             <div className="text-[10px] font-semibold" style={{ color: "#2563eb" }}>COLLEGES MATCHING CRITERIA</div>
//             <div className="text-2xl font-bold mt-1" style={{ color: "#2563eb" }}>245 <span className="text-sm font-normal">(estimated)</span></div>
//           </div>
//         </div>
//       </div>
//     );
//   }
//   if (step === 3) {
//     return (
//       <div className="w-64 flex-shrink-0 space-y-3">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">WHAT TPOs WILL SEE</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border text-[10px] space-y-1.5">
//             <div className="font-semibold text-xs">TPObridge</div>
//             <div className="text-muted-foreground">We are excited to announce our hiring drive for {req?.roleTitle || "Software Engineer"}...</div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="text-xs font-semibold mb-3">Drive Summary</div>
//           {[["Company", drive.companyName || "TPObridge"], ["Role", req?.roleTitle || "Software Engineer"], ["CTC/Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"], ["Eligible Colleges (Est.)", "245"], ["Response Deadline", drive.responseDeadline || "25 June 2026"]].map(([label, val]) => (
//             <div key={label} className="flex justify-between text-[10px] py-0.5">
//               <span className="text-muted-foreground">{label}</span>
//               <span className="font-medium">{val}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }
//   // Step 1: no side panel (removed)
//   return null;
// }

// // ─── Step 1: Drive Details ────────────────────────────────────────────────────

// function Step1({ drive, setDrive }: { drive: DriveDetails; setDrive: (d: DriveDetails) => void }) {
//   const fileRef = useRef<HTMLInputElement>(null);
//   const update = (key: keyof DriveDetails, val: string | null) => setDrive({ ...drive, [key]: val });
//   const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => update("logo", reader.result as string);
//     reader.readAsDataURL(file);
//   };
//   return (
//     <div className="space-y-4">
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <Building2 size={12} />
//           </div>
//           <h3 className="font-semibold text-foreground">Company & Drive Information</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Logo</label>
//             <div onClick={() => fileRef.current?.click()}
//               className="w-full h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               {drive.logo ? (
//                 <img src={drive.logo} className="w-full h-full object-contain rounded-xl p-2" alt="logo" />
//               ) : (
//                 <>
//                   <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1" style={{ background: "#dbeafe" }}>
//                     <Upload size={14} style={{ color: "#2563eb" }} />
//                   </div>
//                   <span className="text-[10px] text-muted-foreground text-center">Upload Logo<br />PNG or JPG · Square</span>
//                 </>
//               )}
//             </div>
//             <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Name</label>
//             <input value={drive.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Company Pending"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Name <span className="text-red-400">*</span></label>
//           <input value={drive.driveName} onChange={(e) => update("driveName", e.target.value)} placeholder="Enter drive name"
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
//             Company Description <span className="text-[10px] text-muted-foreground font-normal">(will be pre-filled for future drives)</span>
//           </label>
//           <textarea value={drive.companyDescription} onChange={(e) => update("companyDescription", e.target.value)} rows={3}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
//           </div>
//           <h3 className="font-semibold text-foreground">Location & Mode</h3>
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Mode <span className="text-red-400">*</span></label>
//         <div className="flex flex-wrap gap-3 mb-5">
//           {(["On-campus", "Virtual", "Hybrid"] as DriveMode[]).map((m) => (
//             <button key={m} onClick={() => update("driveMode", m)}
//               className={`px-8 py-3.5 rounded-xl text-sm font-semibold transition-all text-center ${drive.driveMode === m ? "text-white shadow-md" : "bg-white border border-border text-muted-foreground hover:border-blue-300"}`}
//               style={drive.driveMode === m ? { background: "#2563eb" } : {}}>
//               {m}
//             </button>
//           ))}
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Response Deadline <span className="text-red-400">*</span></label>
//         <div className="relative w-60">
//           <input type="date" value={drive.responseDeadline} onChange={(e) => update("responseDeadline", e.target.value)}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           <p className="text-[10px] text-muted-foreground mt-1">TPO responses will stop being accepted after this date.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 2: Requirements ─────────────────────────────────────────────────────

// function Step2({ requirements, setRequirements }: { requirements: Requirement[]; setRequirements: (r: Requirement[]) => void }) {
//   const [activeReq, setActiveReq] = useState(0);
//   const updateReq = (idx: number, patch: Partial<Requirement>) =>
//     setRequirements(requirements.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
//   const toggleItem = (idx: number, field: "yearOfPassing" | "eligibleBranches" | "degreeTypes", val: string) => {
//     const arr = requirements[idx][field];
//     updateReq(idx, { [field]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] });
//   };
//   const req = requirements[activeReq] || requirements[0];
//   return (
//     <div className="space-y-4">
//       <div className="flex items-center gap-2 flex-wrap">
//         {requirements.map((r, i) => (
//           <button key={r.id} onClick={() => setActiveReq(i)}
//             className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${activeReq === i ? "border-blue-300 bg-blue-50 text-blue-700" : "border-border bg-white text-muted-foreground hover:border-blue-200"}`}>
//             Requirement #{i + 1}
//             {r.roleTitle && <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "#dbeafe", color: "#2563eb" }}>{r.roleTitle}</span>}
//           </button>
//         ))}
//         <button onClick={() => { setRequirements([...requirements, defaultRequirement()]); setActiveReq(requirements.length); }}
//           className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-dashed border-border text-muted-foreground hover:border-blue-400 hover:text-blue-600 transition-all">
//           <Plus size={13} /> Add Role
//         </button>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Briefcase size={12} /></div>
//           <h3 className="font-semibold">Role Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Role / Job Title <span className="text-red-400">*</span></label>
//             <input value={req.roleTitle} onChange={(e) => updateReq(activeReq, { roleTitle: e.target.value })} placeholder="e.g. Software Engineer"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Employment Type <span className="text-red-400">*</span></label>
//             <div className="flex gap-2">
// {(["Full-time", "Internship", "Part-time"] as EmploymentType[]).map((t) => (
//                 <button key={t} onClick={() => updateReq(activeReq, { employmentType: t })}
//                   className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${req.employmentType === t ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                   style={req.employmentType === t ? { background: "#2563eb" } : {}}>{t}</button>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">CTC / Stipend</label>
//             <div className="relative">
//               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">₹</span>
//               <input value={req.ctcStipend} onChange={(e) => updateReq(activeReq, { ctcStipend: e.target.value })} placeholder="e.g. 4.5 LPA"
//                 className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//             </div>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Candidates Needed (N) <span className="text-red-400">*</span></label>
//             <input value={req.candidatesNeeded} onChange={(e) => updateReq(activeReq, { candidatesNeeded: e.target.value })} placeholder="e.g. 50"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Users size={12} /></div>
//           <h3 className="font-semibold">Eligibility Criteria</h3>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Year of Passing (YOP) <span className="text-red-400">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {PASSING_YEARS.map((y) => (
//               <button key={y} onClick={() => toggleItem(activeReq, "yearOfPassing", y)}
//                 className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${req.yearOfPassing.includes(y) ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                 style={req.yearOfPassing.includes(y) ? { background: "#2563eb" } : {}}>{y}</button>
//             ))}
//           </div>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Eligible Branches</label>
//           <div className="flex flex-wrap gap-2">
//             {req.eligibleBranches.map((b) => (
//               <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {b}<button onClick={() => toggleItem(activeReq, "eligibleBranches", b)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Branches
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_BRANCHES.filter(b => !req.eligibleBranches.includes(b)).map(b => (
//                   <button key={b} onClick={() => toggleItem(activeReq, "eligibleBranches", b)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{b}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div>
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Degree Type</label>
//           <div className="flex flex-wrap gap-2">
//             {req.degreeTypes.map((d) => (
//               <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {d}<button onClick={() => toggleItem(activeReq, "degreeTypes", d)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Degree Type
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_DEGREES.filter(d => !req.degreeTypes.includes(d)).map(d => (
//                   <button key={d} onClick={() => toggleItem(activeReq, "degreeTypes", d)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{d}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Academic Requirements</h3>
//         </div>
//         <div className="grid grid-cols-3 gap-4 mb-4">
//           {[{ label: "Min CGPA", field: "minCGPA" as const }, { label: "Backlogs", field: "backlogs" as const }, { label: "Year Gap Policy", field: "yearGapPolicy" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "Allowed", "Not Allowed", "6.0", "6.5", "7.0", "7.5", "8.0"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//             </div>
//           ))}
//         </div>
//         <div className="grid grid-cols-3 gap-4">
//           {[{ label: "Min 10th %", field: "min10th" as const }, { label: "Min 12th %", field: "min12th" as const }, { label: "Min Diploma %", field: "minDiploma" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "50%", "55%", "60%", "65%", "70%", "75%", "80%"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//            </div>
//           ))}
//         </div>
//       </div>

//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Additional Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Job Description (2–3 lines)</label>
//             <textarea
//               value={req.jobDescription}
//               onChange={(e) => updateReq(activeReq, { jobDescription: e.target.value })}
//               placeholder="Brief role description..."
//               rows={3}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Upload JD File (PDF, DOC, DOCX)</label>
//             <label className="w-full h-[88px] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               <Upload size={14} style={{ color: "#2563eb" }} />
//               <span className="text-xs mt-1" style={{ color: "#2563eb" }}>
//                 {req.jdFileName ? req.jdFileName : "Choose file or drag and drop"}
//               </span>
//               <span className="text-[10px] text-muted-foreground mt-0.5">Max size 10 MB</span>
//               <input
//                 type="file"
//                 accept=".pdf,.doc,.docx"
//                 className="hidden"
//                 onChange={(e) => updateReq(activeReq, { jdFileName: e.target.files?.[0]?.name || null })}
//               />
//             </label>
//           </div>
//         </div>
       
//       </div>
//     </div>
//   );
// }

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// type MessageKey = "preForm" | "postSubmission" | "whatNext";
// interface Messages { preForm: string; postSubmission: string; whatNext: string; }

// function Step3({ messages, setMessages, drive, req }: {
//   messages: Messages;
//   setMessages: (m: Messages) => void;
//   drive: DriveDetails;
//   req: Requirement;
// }) {
//   const [editingMsg, setEditingMsg] = useState<MessageKey | null>(null);
//   const [tones, setTones] = useState<Record<MessageKey, string>>({
//     preForm: "Professional", postSubmission: "Professional", whatNext: "Professional",
//   });

//   const companyName = drive.companyName || "Company Pending";
//   const driveName = drive.driveName || "jhfwejk";
//   const roleName = req.roleTitle || "Software Engineer";
//   const deadline = drive.responseDeadline || "2026-06-24";

//   const defaultMessages: Record<MessageKey, string> = {
//     preForm: `Dear <College Name>,\n\nWe are excited to announce our hiring drive for ${roleName}. We are looking for talented and passionate students from your esteemed institution to join ${companyName} and be a part of our growth journey.\n\nPlease fill out the interest form to help us know more about your college and student strength.`,
//     postSubmission: `Thank you, <TPO Name>!\n\nWe've received your submission for ${driveName}. Our team will review it within 48 hours and get back to you shortly.`,
//     whatNext: `Our team will review all responses by ${deadline}.\n\nShortlisted colleges will receive an email with drive dates and further details.\n\nFor queries, reach out to us at support@${companyName.toLowerCase().replace(/\s+/g, "")}.com`,
//   };

//   const getValue = (key: MessageKey) => messages[key] || defaultMessages[key];

//   const msgDefs = [
//     { key: "preForm" as MessageKey, num: 1, label: "Pre-Form Introduction Message", subtitle: "Shown before TPO fills the form" },
//     { key: "postSubmission" as MessageKey, num: 2, label: "Post-Submission Confirmation Message", subtitle: "Shown after TPO submits the form" },
//     { key: "whatNext" as MessageKey, num: 3, label: "What Happens Next", subtitle: "Shown to set expectations for the next steps" },
//   ];

//   const TONES = ["Professional", "Friendly", "Urgent"];

//   const timelineSteps = [
//     { label: "Pre-Form\nIntroduction", active: true },
//     { label: "Form\nSubmission", active: false },
//     { label: "Drive\nConfirmation", active: false },
//     { label: "Shortlisting &\nEmailing", active: false },
//     { label: "Drive\nInvitation", active: false },
//   ];

//   return (
//     <div className="space-y-4">
//       {/* Message Timeline Card */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-4">Message Timeline</div>
//         <div className="flex items-start gap-0">
//           {timelineSteps.map((t, i) => (
//             <div key={i} className="flex items-start flex-1 last:flex-none">
//               <div className="flex flex-col items-center flex-shrink-0">
//                 {/* Circle */}
//                 <div
//                   className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
//                     t.active ? "border-transparent" : "border-gray-200 bg-white"
//                   }`}
//                   style={t.active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//                 >
//                   {t.active ? (
//                     <Check size={13} className="text-white" strokeWidth={3} />
//                   ) : (
//                     <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
//                   )}
//                 </div>
//                 {/* Label */}
//                 <div className={`text-[10px] text-center mt-1.5 leading-tight whitespace-pre-line font-medium ${t.active ? "text-gray-800" : "text-gray-400"}`}>
//                   {t.label}
//                 </div>
//               </div>
//               {/* Connector line */}
//               {i < timelineSteps.length - 1 && (
//                 <div className="flex-1 h-px mt-3.5 mx-1" style={{ background: "#e5e7eb" }} />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Message Builder */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-1">Message Builder</div>
//         <p className="text-xs text-gray-500 mb-5">
//           Craft clear and engaging messages for TPOs. Use tokens like{" "}
//           <code className="px-1.5 py-0.5 rounded text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-100">
//             {"{{college_name}}"}
//           </code>{" "}
//           for personalization.
//         </p>

//         <div className="space-y-4">
//           {msgDefs.map((msg) => {
//             const isEditing = editingMsg === msg.key;
//             const charCount = getValue(msg.key).length;

//             return (
//               <div key={msg.key} className="rounded-xl border border-gray-200 overflow-hidden">
//                 <div className="grid grid-cols-[240px_1fr] divide-x divide-gray-100">
//                   {/* LEFT — number + label + subtitle only */}
//                   <div className="px-5 py-5 flex flex-col gap-2">
//                     <div className="flex items-start gap-3">
//                       <span
//                         className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
//                         style={{ background: "#2563eb" }}
//                       >
//                         {msg.num}
//                       </span>
//                       <div>
//                         <div className="text-sm font-semibold text-gray-900">{msg.label}</div>
//                         <div className="text-[11px] text-gray-400 mt-0.5">{msg.subtitle}</div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* RIGHT — Edit button, message, tone row */}
//                   <div className="px-5 py-5 flex flex-col gap-3">
//                     {/* Edit button top right */}
//                     <div className="flex justify-end">
//                       <button
//                         onClick={() => setEditingMsg(isEditing ? null : msg.key)}
//                         className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
//                       >
//                         <Edit3 size={12} /> {isEditing ? "Done" : "Edit"}
//                       </button>
//                     </div>

//                     {/* Message content or textarea */}
//                     {isEditing ? (
//                       <>
//                         <textarea
//                           value={getValue(msg.key)}
//                           onChange={(e) => setMessages({ ...messages, [msg.key]: e.target.value })}
//                           rows={5}
//                           className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none font-normal"
//                         />
//                         <div className="flex flex-wrap gap-1.5">
//                           {["{{college_name}}", "{{tpo_name}}", "{{drive_name}}", "{{response_deadline}}", "{{company_name}}"].map(tok => (
//                             <button
//                               key={tok}
//                               onClick={() => setMessages({ ...messages, [msg.key]: getValue(msg.key) + " " + tok })}
//                               className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
//                             >
//                               {tok}
//                             </button>
//                           ))}
//                         </div>
//                       </>
//                     ) : (
//                       <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
//                         {getValue(msg.key)}
//                       </div>
//                     )}

//                     {/* Bottom row — tone buttons left, char count right */}
//                     <div className="flex items-center justify-between mt-auto pt-2">
//                       <div className="flex items-center gap-2">
//                         {TONES.map((tone) => {
//                           const active = tones[msg.key] === tone;
//                           return (
//                             <button
//                               key={tone}
//                               onClick={() => setTones({ ...tones, [msg.key]: tone })}
//                               className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
//                                 active
//                                   ? "text-white border-transparent"
//                                   : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"
//                               }`}
//                               style={active ? { background: "#2563eb" } : {}}
//                             >
//                               {tone}
//                             </button>
//                           );
//                         })}
//                       </div>
//                       <div className="text-[11px] text-gray-400 font-medium">{charCount} / 288</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 4: Drive Summary ────────────────────────────────────────────────────

// function Step4({ drive, requirements }: { drive: DriveDetails; requirements: Requirement[] }) {
//   const [contactName, setContactName] = useState("Rahul Sharma – Talent Acquisition Manager");
//   const [contactEmail, setContactEmail] = useState("rahul@company.com");
//   const [showContact, setShowContact] = useState(true);
//   const [linkGenerated, setLinkGenerated] = useState(false);
//   const [showPreview, setShowPreview] = useState(false);

//   const overviewFields = [
//     { icon: <Building2 size={16} style={{ color: "#2563eb" }} />, label: "Company", value: drive.companyName || "TPObridge" },
//     { icon: <FileText size={16} style={{ color: "#2563eb" }} />, label: "Drive Name", value: drive.driveName || "—" },
//     { icon: <Users size={16} style={{ color: "#2563eb" }} />, label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, label: "Mode", value: drive.driveMode || "On-campus" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Deadline", value: drive.responseDeadline || "—" },
//     { icon: <MapPin size={16} style={{ color: "#2563eb" }} />, label: "States", value: "All India" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Months", value: "TBD" },
//     { icon: <Briefcase size={16} style={{ color: "#2563eb" }} />, label: "Requirements", value: `${requirements.length} role${requirements.length > 1 ? "s" : ""}` },
//   ];

//  const req = requirements[0];

//   return (
//     <div className="space-y-5">

//       {/* ── Preview Form Modal ─────────────────────────────────────────── */}
//       {showPreview && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//           style={{ background: "rgba(15,10,40,0.55)" }}
//           onClick={() => setShowPreview(false)}
//         >
//           <div
//             className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
//             style={{ maxHeight: "90vh" }}
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div
//               className="relative px-6 py-5 flex-shrink-0"
//               style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}
//             >
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
//               >
//                 <X size={14} className="text-white" />
//               </button>
//               <div className="flex items-center gap-4">
//                 {drive.logo ? (
//                   <img src={drive.logo} className="w-14 h-14 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
//                 ) : (
//                   <div className="w-14 h-14 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-xl"
//                     style={{ background: "rgba(255,255,255,0.15)" }}>
//                     {(drive.companyName || "T").charAt(0)}
//                   </div>
//                 )}
//                 <div>
//                   <div className="text-white font-bold text-xl leading-tight">{drive.companyName || "TPObridge"}</div>
//                   <div className="text-white/70 text-xs mt-1">{drive.driveName || "Campus Drive"}</div>
//                   <div className="flex items-center gap-2 mt-2">
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline || "—"}</span>
//                   </div>
//                 </div>
//               </div>
//               {/* TPO form label */}
//               <div className="mt-4 flex items-center gap-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
//                 <span className="text-white/80 text-[11px] font-medium">This is how TPOs will see your drive form</span>
//               </div>
//             </div>

//             {/* Scrollable body */}
//             <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

//               {/* Company Description */}
//               {drive.companyDescription && (
//                 <div className="rounded-xl border border-border p-4 bg-gray-50">
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
//                   <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
//                 </div>
//               )}

//               {/* Role cards */}
//               {requirements.map((r, idx) => (
//                 <div key={r.id} className="rounded-xl border border-border overflow-hidden">
//                   {/* Role header */}
//                   <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
//                     <div className="flex items-center gap-2">
//                       <Briefcase size={14} style={{ color: "#2563eb" }} />
//                       <span className="text-sm font-bold" style={{ color: "#2563eb" }}>
//                         Role {idx + 1}: {r.roleTitle || "Untitled Role"}
//                       </span>
//                     </div>
//                     <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>
//                       {r.employmentType}
//                     </span>
//                   </div>

//                   <div className="p-5 space-y-4">
//                     {/* Key stats row */}
//                     <div className="grid grid-cols-3 gap-3">
//                       {[
//                         { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
//                         { label: "Openings", value: r.candidatesNeeded || "—" },
//                         { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
//                       ].map(({ label, value }) => (
//                         <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
//                           <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
//                           <div className="text-sm font-bold text-gray-900">{value}</div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Eligible Branches */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.eligibleBranches.map(b => (
//                           <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Degree Types */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Degree Types</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.degreeTypes.map(d => (
//                           <span key={d} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{d}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Academic Requirements */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
//                       <div className="grid grid-cols-3 gap-2">
//                         {[
//                           { label: "Min CGPA", value: r.minCGPA },
//                           { label: "Backlogs", value: r.backlogs },
//                           { label: "Year Gap", value: r.yearGapPolicy },
//                           { label: "Min 10th %", value: r.min10th },
//                           { label: "Min 12th %", value: r.min12th },
//                           { label: "Min Diploma %", value: r.minDiploma },
//                         ].map(({ label, value }) => (
//                           <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
//                             <span className="text-gray-500 font-semibold">{label}</span>
//                             <span className="font-bold text-gray-900">{value}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* TPO Interest Form Fields */}
//               <div className="rounded-xl border border-border overflow-hidden">
//                 <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
//                   <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
//                   <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields that TPOs will fill when responding</div>
//                 </div>
//                 <div className="p-5 space-y-3">
//                   {[
//                     { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
//                     { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
//                     { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
//                     { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
//                     { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
//                     { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
//                   ].map(({ label, placeholder, required }) => (
//                     <div key={label}>
//                       <label className="text-xs font-bold text-gray-600 block mb-1">
//                         {label} {required && <span className="text-red-500">*</span>}
//                       </label>
//                       <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">
//                         {placeholder}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>

//             {/* Modal Footer */}
//             <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
//               <span className="text-xs text-gray-500 font-medium">Preview only — TPOs see this when they open your drive link</span>
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 Close Preview
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Drive Overview */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">Drive Overview</div>
//             <div className="text-[11px] text-gray-400">All the key details of your drive at a glance.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-4 gap-4">
//           {overviewFields.map(({ icon, label, value }) => (
//             <div key={label} className="flex flex-col gap-2">
//               <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
//                 {icon} {label}
//               </div>
//               <div className="text-sm font-semibold text-gray-900">{value}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Preview & Share */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Eye size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-sm font-semibold text-gray-900">Preview & Share</div>
//         </div>
//         <div className="grid grid-cols-2 gap-4">
//           {/* Preview Form */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Preview Form</div>
//             <div className="text-[11px] text-gray-400 mb-4">See how the application form will appear to TPOs.</div>
//             <button
//               onClick={() => setShowPreview(true)}
//               className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
//               <Eye size={14} /> Preview Form
//             </button>
//           </div>
//           {/* Generate Drive Link */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Generate Drive Link</div>
//             <div className="text-[11px] text-gray-400 mb-4">Generate and share your drive link with TPOs.</div>
//             {linkGenerated ? (
//               <div className="space-y-2">
//                 <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs font-mono text-gray-600 truncate">
//                   https://tpo.app/campus/{(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026
//                 </div>
//                 <button
//                   onClick={() => navigator.clipboard?.writeText(`https://tpo.app/campus/${(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026`)}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-all"
//                 >
//                   <Copy size={13} /> Copy Link
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => setLinkGenerated(true)}
//                 className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={14} /> Generate Drive Link
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Recruiter Contact Information */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-1">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Users size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">
//               Recruiter Contact Information <span className="text-[11px] text-gray-400 font-normal">(Optional)</span>
//             </div>
//             <div className="text-[11px] text-gray-400">These details will be visible to shortlisted colleges.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mt-5">
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Person Name &amp; Role <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactName}
//               onChange={(e) => setContactName(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Email <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactEmail}
//               onChange={(e) => setContactEmail(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//         </div>
//         <label className="flex items-center gap-2 mt-4 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={showContact}
//             onChange={(e) => setShowContact(e.target.checked)}
//             className="w-4 h-4 rounded accent-purple-600"
//           />
//           <span className="text-xs text-gray-600 font-medium">Show contact details to shortlisted colleges</span>
//         </label>
//       </div>
//     </div>
//   );
// }
// // ─── Campus Drive Wizard ──────────────────────────────────────────────────────

// function CampusDriveWizard({ onViewResponses }: { onViewResponses: () => void }) {
//   const [step, setStep] = useState<Step>(1);
//   const [savedDraft, setSavedDraft] = useState(false);
//   const [showLinksModal, setShowLinksModal] = useState(false);
//   const [drive, setDrive] = useState<DriveDetails>({
//     companyName: "Company Pending", driveName: "", companyDescription: "TPObridge is a SaaS platform for Employers and Colleges to connect for seamless campus hiring!",
//     driveMode: "On-campus", responseDeadline: "", logo: null,
//   });
//   const [requirements, setRequirements] = useState<Requirement[]>([defaultRequirement()]);
//   const [messages, setMessages] = useState<Messages>({ preForm: "", postSubmission: "", whatNext: "" });

//   const stepTitles: Record<Step, { title: string; subtitle: string }> = {
//     1: { title: "Campus Drive Creation", subtitle: "Create and configure your hiring drive" },
//     2: { title: "Job Requirements", subtitle: "Add one or more roles for this drive. TPOs respond to all roles in one form." },
//     3: { title: "TPO Messages", subtitle: "Write messages that TPOs will see. Use tokens like {{college_name}} for personalization." },
//     4: { title: "Drive Summary", subtitle: "Review your drive before launching." },
//   };

//   const handleSaveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

//   return (
//     <>
//       {/* My Created Links modal */}
//       {showLinksModal && <MyCreatedLinksModal onClose={() => setShowLinksModal(false)} />}

//       <div className="px-6 py-5">
//         <button onClick={() => step > 1 && setStep((step - 1) as Step)}
//           className={`flex items-center gap-1.5 text-sm mb-3 transition-all ${step > 1 ? "text-blue-600 hover:text-blue-800" : "opacity-0 pointer-events-none"}`}>
//           <ArrowLeft size={14} /> Back to {step === 2 ? "Drive Details" : step === 3 ? "Requirements" : "Messages"}
//         </button>

//         {/* Page header — with My Created Links button on Step 1 */}
//         <div className="flex items-center justify-between mb-5">
//           <div>
//             <h1 className="text-2xl font-bold text-foreground">{stepTitles[step].title}</h1>
//             <p className="text-sm text-muted-foreground mt-0.5">{stepTitles[step].subtitle}</p>
//           </div>
//           <div className="flex items-center gap-3">
//             {/* My Created Links button — only on Step 1 (Drive Details) */}
//             {step === 1 && (
//               <button
//                 onClick={() => setShowLinksModal(true)}
//                 className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={15} /> My Created Links
//               </button>
//             )}
//             <span className="text-xs text-muted-foreground">Step {step} of 3</span>
//             <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full rounded-full transition-all" style={{ width: `${(step / 3) * 100}%`, background: "#2563eb" }} />
//             </div>
//           </div>
//         </div>

//         <div className="mb-6"><StepBar step={step} /></div>

//         {/* Content area — full width on Step 1, side panel on Steps 2 & 3 */}
//         <div className={`flex gap-5 items-start ${step === 1 ? "" : ""}`}>
//           <div className="flex-1 min-w-0">
//             {step === 1 && <Step1 drive={drive} setDrive={setDrive} />}
//             {step === 2 && <Step2 requirements={requirements} setRequirements={setRequirements} />}
//             {step === 3 && <Step3 messages={messages} setMessages={setMessages} drive={drive} req={requirements[0]} />}
//             {step === 4 && <Step4 drive={drive} requirements={requirements} />}
//           </div>
          
//         </div>

//         <div className="flex items-center justify-between mt-6 pt-5 border-t border-border">
//           <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground" onClick={onViewResponses}>
//             <Eye size={14} /> View Responses
//           </button>
//           <div className="flex items-center gap-3">
//             <button onClick={handleSaveDraft}
//               className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${savedDraft ? "border-green-300 text-green-700 bg-green-50" : "border-border text-muted-foreground hover:border-blue-300 hover:text-blue-600"}`}>
//               {savedDraft ? <Check size={14} strokeWidth={3} /> : <Save size={14} />}
//               {savedDraft ? "Saved!" : "Save Draft"}
//             </button>
//             <button
//               onClick={() => step < 4 ? setStep((step + 1) as Step) : onViewResponses()}
//               className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//               style={{ background: "#2563eb" }}>
//               {step === 4 ? "Finish & Launch 🚀" : step === 3 ? "Continue to Drive Summary →" : step === 2 ? "Continue to Messages →" : "Continue to Requirements →"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // ─── Placeholder Page ─────────────────────────────────────────────────────────

// function PlaceholderPage({ title }: { title: string }) {
//   return (
//     <div className="flex flex-col items-center justify-center h-full text-center py-24">
//       <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#dbeafe" }}>
//         <BarChart2 size={28} style={{ color: "#2563eb" }} />
//       </div>
//       <div className="text-lg font-semibold text-foreground mb-1">{title}</div>
//       <div className="text-sm text-muted-foreground">This page is coming soon.</div>
//     </div>
//   );
// }

// // ─── Main App ─────────────────────────────────────────────────────────────────

// export default function CampusDashboard() {
//   const [activePage, setActivePage] = useState<Page>("campus-drive");

//   return (
//     <div className="flex h-screen overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
//       <Sidebar activePage={activePage} setActivePage={setActivePage} />
//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         <Header />
//         <main className="flex-1 overflow-y-auto relative"
//           style={{ background: "radial-gradient(1200px 600px at -10% -10%, #dbeafe 0%, transparent 60%), radial-gradient(900px 500px at 110% 10%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f5f6fb 0%,#eff6ff 100%)" }}>
//           {activePage === "dashboard" && <HeroStatsBanner />}
//           {activePage === "campus-drive" && (
//             <CampusDriveWizard onViewResponses={() => setActivePage("drive-responses")} />
//           )}
//           {activePage === "drive-responses" && (
//             <DriveResponsesPage onCreateDrive={() => setActivePage("campus-drive")} />
//           )}
//           {activePage === "dashboard" && <PlaceholderPage title="Dashboard" />}
//           {activePage === "job-post" && <JobPostWizard />}
// {activePage === "job-responses" && <JobPostResponsesPage />}
// {activePage === "outbound" && <CampusOutboundLinksPage />}
//           {activePage === "hiring-requests" && <HiringRequestsPage />}
// {activePage === "profiles" && <ProfileSettingPage />}
//         </main>
//       </div>
//     </div>
//   );
// }
























































// import { useState, useRef, useMemo } from "react";
// import HiringRequestsPage from "./HiringRequestsPage";
// import CampusOutboundLinksPage from "./CampusOutboundLinksPage";
// import ProfileSettingPage from "./ProfileSettingPage";
// import {
//   LayoutDashboard, Link2, FileText, Briefcase, MessageSquare,
//   Building2, Users, ChevronRight, Upload, Plus,
//   X, Check, Edit3, AlertCircle, Zap, LogOut,
//   Bell, HelpCircle, ArrowLeft, Eye, Save, Search,
//   Filter, Download, TrendingUp, Clock, CheckCircle2,
//   XCircle, Mail, Phone, MapPin, ExternalLink, BarChart2,
//   RefreshCw, ChevronDown, Star, Award, Target, Inbox, GraduationCap,
//   Copy,
// } from "lucide-react";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
// } from "recharts";
// import JobPostWizard from "./JobPostWizard";
// import JobPostResponsesPage from "./JobPostResponsesPage";

// // Mini sparkline trend data for KPI cards
// const KPI_SPARKLINES: Record<string, { v: number }[]> = {
//   total: [{ v: 2 }, { v: 4 }, { v: 3 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 10 }],
//   shortlisted: [{ v: 0 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }, { v: 2 }, { v: 3 }],
//   confirmed: [{ v: 0 }, { v: 0 }, { v: 1 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }],
//   pending: [{ v: 4 }, { v: 4 }, { v: 5 }, { v: 4 }, { v: 3 }, { v: 4 }, { v: 3 }],
// };
// // ─── Types ───────────────────────────────────────────────────────────────────

// type DriveMode = "On-campus" | "Virtual" | "Hybrid";
// type EmploymentType = "Full-time" | "Internship" | "Both";
// type Step = 1 | 2 | 3 | 4;
// type Page = "campus-drive" | "drive-responses" | "dashboard" | "job-post" | "job-responses" | "outbound" | "profiles" | "hiring-requests" | "launch-success";

// interface DriveDetails {
//   companyName: string;
//   driveName: string;
//   companyDescription: string;
//   driveMode: DriveMode;
//   responseDeadline: string;
//   logo: string | null;
// }

// interface Requirement {
//   id: string;
//   roleTitle: string;
//   employmentType: EmploymentType;
//   ctcStipend: string;
//   candidatesNeeded: string;
//   yearOfPassing: string[];
//   eligibleBranches: string[];
//   degreeTypes: string[];
//   minCGPA: string;
//   backlogs: string;
//   yearGapPolicy: string;
//   min10th: string;
//   min12th: string;
//   minDiploma: string;
//   jobDescription: string;
//   jdFileName: string | null;
// }

// const defaultRequirement = (): Requirement => ({
//   id: Math.random().toString(36).slice(2),
//   roleTitle: "",
//   employmentType: "Full-time",
//   ctcStipend: "",
//   candidatesNeeded: "",
//   yearOfPassing: ["2026"],
//   eligibleBranches: ["CSE", "IT", "ECE"],
//   degreeTypes: ["B.Tech"],
//   minCGPA: "No bar",
//   backlogs: "Allowed",
//   yearGapPolicy: "Allowed",
//   min10th: "No bar",
//   min12th: "No bar",
//   minDiploma: "No bar",
//   jobDescription: "",
//   jdFileName: null,
// });

// const ALL_BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "EEE", "Civil", "Chemical", "Biotech"];
// const ALL_DEGREES = ["B.Tech", "M.Tech", "B.E", "MCA", "MBA", "BCA", "B.Sc"];
// const PASSING_YEARS = ["2024", "2025", "2026", "2027", "2028"];

// // ─── Mock Data for Drive Link Responses ──────────────────────────────────────

// const MOCK_DRIVES = [
//   { id: "d1", name: "Software Engineer Drive – 2026", role: "Software Engineer", date: "25 Jun 2026", mode: "On-campus" },
//   { id: "d2", name: "Data Analyst Hiring – 2026", role: "Data Analyst", date: "10 Jul 2026", mode: "Virtual" },
//   { id: "d3", name: "Product Manager Campus Drive", role: "Product Manager", date: "5 Aug 2026", mode: "Hybrid" },
// ];

// type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";
// type DriveStage = "All Statuses" | "New" | "Email Sent" | "TPO Confirmed" | "Drive Date Locked" | "Drive Completed" | "Offers Made";

// const DRIVE_STAGES: DriveStage[] = ["All Statuses", "New", "Email Sent", "TPO Confirmed", "Drive Date Locked", "Drive Completed", "Offers Made"];

// const DRIVE_STAGE_CONFIG: Record<Exclude<DriveStage, "All Statuses">, { color: string; bg: string }> = {
//   "New":              { color: "#6b7280", bg: "#f3f4f6" },
//   "Email Sent":       { color: "#0369a1", bg: "#e0f2fe" },
//   "TPO Confirmed":    { color: "#2563eb", bg: "#dbeafe" },
//   "Drive Date Locked":{ color: "#d97706", bg: "#fef3c7" },
//   "Drive Completed":  { color: "#16a34a", bg: "#dcfce7" },
//   "Offers Made":      { color: "#1d4ed8", bg: "#dbeafe" },
// };

// interface CollegeResponse {
//   id: string;
//   college: string;
//   location: string;
//   tpoName: string;
//   tpoEmail: string;
//   tpoPhone: string;
//   studentsCount: number;
//   eligibleCount: number;
//   respondedOn: string;
//   status: ResponseStatus;
//   driveStage: Exclude<DriveStage, "All Statuses">;
//   rating: number;
//   naac: string;
//   website: string;
//   established: string;
//   totalFaculty: number;
//   avgPackage: string;
// }

// const MOCK_RESPONSES: CollegeResponse[] = [
//   { id: "r1", college: "IIT Bombay", location: "Mumbai, MH", tpoName: "Dr. Ramesh Iyer", tpoEmail: "tpo@iitb.ac.in", tpoPhone: "+91 98765 43210", studentsCount: 340, eligibleCount: 210, respondedOn: "12 Jun 2026", status: "Confirmed", driveStage: "Drive Date Locked", rating: 5, naac: "A++", website: "www.iitb.ac.in", established: "1958", totalFaculty: 620, avgPackage: "₹18 LPA" },
//   { id: "r2", college: "NIT Trichy", location: "Trichy, TN", tpoName: "Prof. Sunita Rao", tpoEmail: "placements@nitt.edu", tpoPhone: "+91 87654 32109", studentsCount: 280, eligibleCount: 185, respondedOn: "13 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.nitt.edu", established: "1964", totalFaculty: 380, avgPackage: "₹12 LPA" },
//   { id: "r3", college: "BITS Pilani", location: "Pilani, RJ", tpoName: "Mr. Anil Kumar", tpoEmail: "tpo@bits.ac.in", tpoPhone: "+91 76543 21098", studentsCount: 310, eligibleCount: 240, respondedOn: "14 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.bits-pilani.ac.in", established: "1964", totalFaculty: 450, avgPackage: "₹14 LPA" },
//   { id: "r4", college: "VIT Vellore", location: "Vellore, TN", tpoName: "Dr. Meera Nair", tpoEmail: "placements@vit.ac.in", tpoPhone: "+91 65432 10987", studentsCount: 520, eligibleCount: 380, respondedOn: "14 Jun 2026", status: "Confirmed", driveStage: "Offers Made", rating: 4, naac: "A+", website: "www.vit.ac.in", established: "1984", totalFaculty: 790, avgPackage: "₹9 LPA" },
//   { id: "r5", college: "SRM Institute", location: "Chennai, TN", tpoName: "Ms. Priya Das", tpoEmail: "tpo@srmist.edu.in", tpoPhone: "+91 54321 09876", studentsCount: 460, eligibleCount: 290, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A+", website: "www.srmist.edu.in", established: "1985", totalFaculty: 600, avgPackage: "₹8 LPA" },
//   { id: "r6", college: "Manipal Institute", location: "Manipal, KA", tpoName: "Mr. Suresh Bhat", tpoEmail: "placement@manipal.edu", tpoPhone: "+91 43210 98765", studentsCount: 390, eligibleCount: 245, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A", website: "www.manipal.edu", established: "1953", totalFaculty: 540, avgPackage: "₹7.5 LPA" },
//   { id: "r7", college: "PSG Tech", location: "Coimbatore, TN", tpoName: "Dr. Kavitha S", tpoEmail: "tpo@psgtech.edu", tpoPhone: "+91 32109 87654", studentsCount: 220, eligibleCount: 160, respondedOn: "16 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 3, naac: "A", website: "www.psgtech.edu", established: "1951", totalFaculty: 290, avgPackage: "₹6 LPA" },
//   { id: "r8", college: "Amrita University", location: "Coimbatore, TN", tpoName: "Prof. Deepak Nair", tpoEmail: "placements@amrita.edu", tpoPhone: "+91 21098 76543", studentsCount: 175, eligibleCount: 110, respondedOn: "16 Jun 2026", status: "Rejected", driveStage: "New", rating: 3, naac: "A+", website: "www.amrita.edu", established: "1994", totalFaculty: 310, avgPackage: "₹5.5 LPA" },
//   { id: "r9", college: "Thapar Institute", location: "Patiala, PB", tpoName: "Ms. Ritu Sharma", tpoEmail: "tpo@thapar.edu", tpoPhone: "+91 10987 65432", studentsCount: 198, eligibleCount: 145, respondedOn: "17 Jun 2026", status: "Withdrawn", driveStage: "New", rating: 4, naac: "A", website: "www.thapar.edu", established: "1956", totalFaculty: 350, avgPackage: "₹8 LPA" },
//   { id: "r10", college: "Jadavpur University", location: "Kolkata, WB", tpoName: "Dr. Souvik Sen", tpoEmail: "placement@jadavpur.edu", tpoPhone: "+91 98765 12345", studentsCount: 265, eligibleCount: 190, respondedOn: "17 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 5, naac: "A+", website: "www.jadavpur.edu", established: "1955", totalFaculty: 410, avgPackage: "₹9.5 LPA" },
// ];

// const CHART_DATA = [
//   { day: "Jun 10", responses: 2 },
//   { day: "Jun 11", responses: 5 },
//   { day: "Jun 12", responses: 8 },
//   { day: "Jun 13", responses: 12 },
//   { day: "Jun 14", responses: 18 },
//   { day: "Jun 15", responses: 22 },
//   { day: "Jun 16", responses: 28 },
//   { day: "Jun 17", responses: 31 },
// ];

// const BRANCH_DATA = [
//   { name: "CSE", value: 38 },
//   { name: "IT", value: 22 },
//   { name: "ECE", value: 18 },
//   { name: "Mechanical", value: 12 },
//   { name: "Others", value: 10 },
// ];
// const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

// const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
//   Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
//   Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} /> },
//   Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} /> },
//   Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} /> },
//   Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} /> },
// };

// // ─── Mock Created Campus Drive Links ─────────────────────────────────────────

// const MOCK_CREATED_LINKS = [
//   {
//     id: 1,
//     company: "TechCorp Solutions",
//     role: "Software Engineer",
//     status: "Active",
//     createdOn: "Created (5) : Jun 12, 2026",
//     responses: 12,
//     url: "https://tpo.app/campus/techcorp-swe-2026",
//     avatar: "T",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 2,
//     company: "Infosys Limited",
//     role: "System Analyst",
//     status: "Active",
//     createdOn: "Created (5) : May 14, 2026",
//     responses: 45,
//     url: "https://tpo.app/campus/infosys-sa-2026",
//     avatar: "I",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 3,
//     company: "Wipro Technologies",
//     role: "Data Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Apr 20, 2026",
//     responses: 31,
//     url: "https://tpo.app/campus/wipro-da-2026",
//     avatar: "W",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 4,
//     company: "Accenture India",
//     role: "Business Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Mar 28, 2026",
//     responses: 78,
//     url: "https://tpo.app/campus/accenture-ba-2026",
//     avatar: "A",
//     avatarBg: "from-cyan-500 to-cyan-700",
//   },
//   {
//     id: 5,
//     company: "Tata Consultancy Services",
//     role: "Frontend Developer",
//     status: "Active",
//     createdOn: "Created (5) : Feb 01, 2026",
//     responses: 95,
//     url: "https://tpo.app/campus/tcs-fe-2026",
//     avatar: "T",
//     avatarBg: "from-teal-500 to-teal-700",
//   },
// ];

// // ─── My Created Links Modal ───────────────────────────────────────────────────

// function MyCreatedLinksModal({ onClose }: { onClose: () => void }) {
//   const [activeTab, setActiveTab] = useState(0);
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden"
//         style={{ maxHeight: "85vh" }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="px-6 pt-6 pb-4 flex items-start justify-between">
//           <div>
//             <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
//             <p className="text-sm text-gray-500 mt-0.5">
//               View and share your previously generated campus drive links.
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition ml-4 flex-shrink-0"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="px-6 flex gap-4 border-b border-gray-100">
//           {["All", "Active", "Expired"].map((tab, i) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(i)}
//               className={`pb-3 text-sm font-semibold border-b-2 transition ${
//                 activeTab === i
//                   ? "border-blue-600 text-blue-700"
//                   : "border-transparent text-gray-400 hover:text-gray-600"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* List */}
//         <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 190px)" }}>
//           {MOCK_CREATED_LINKS.map((link) => (
//             <div
//               key={link.id}
//               className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
//             >
//               {/* Top row */}
//               <div className="flex items-center gap-3 mb-1">
//                 <div
//                   className={`w-9 h-9 rounded-xl bg-gradient-to-br ${link.avatarBg} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
//                 >
//                   {link.avatar}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <span className="font-bold text-gray-900 text-sm">{link.company}</span>
//                     <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
//                     <span className="text-xs text-green-600 font-medium">{link.status}</span>
//                   </div>
//                   <div className="text-xs text-gray-500 mt-0.5">
//                     {link.role} · {link.createdOn}
//                   </div>
//                 </div>
//                 {/* Actions */}
//                 <div className="flex gap-2 flex-shrink-0">
//                   <button
//                     onClick={() => navigator.clipboard?.writeText(link.url)}
//                     className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold inline-flex items-center gap-1.5 transition"
//                   >
//                     <Copy size={12} /> Copy Link
//                   </button>
//                   <button
//                     className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
//                     style={{ background: "linear-gradient(135deg,#2563eb,#9333ea)" }}
//                   >
//                     <ExternalLink size={12} /> Manage Link
//                   </button>
//                 </div>
//               </div>
//               {/* URL */}
//               <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{link.url}</div>
//               {/* Responses */}
//               <div className="ml-12 mt-0.5 text-[11px] text-gray-500">
//                 <span className="font-semibold text-blue-600">{link.responses}</span> responses
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
//           <span className="text-xs text-gray-400">
//             Showing {MOCK_CREATED_LINKS.length} of {MOCK_CREATED_LINKS.length} links
//           </span>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── College Detail Modal ─────────────────────────────────────────────────────

// function CollegeDetailModal({ row, onClose }: { row: CollegeResponse; onClose: () => void }) {
//   const s = STATUS_CONFIG[row.status];
//   const stageConf = DRIVE_STAGE_CONFIG[row.driveStage];
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}>
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
//         {/* Header banner */}
//         <div className="relative px-6 pt-5 pb-6" style={{ background: `linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)` }}>
//           <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
//             <X size={14} className="text-white" />
//           </button>
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-xl border-4 border-white shadow-lg flex items-center justify-center overflow-hidden bg-white shrink-0 relative">
//               <img
//                 src={`https://www.google.com/s2/favicons?domain=${row.website.replace(/^www\./, "")}&sz=128`}
//                 alt={`${row.college} logo`}
//                 className="w-full h-full object-contain p-1 bg-white"
//                 onError={(e) => {
//                   const t = e.currentTarget;
//                   t.style.display = "none";
//                   (t.nextElementSibling as HTMLElement)!.style.display = "flex";
//                 }}
//               />
//               <span className="absolute inset-0 hidden items-center justify-center text-white font-bold" style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 45%)` }}>
//                 <GraduationCap size={28} />
//               </span>
//             </div>
//             <div className="min-w-0">
//               <div className="text-white font-bold text-2xl leading-tight truncate drop-shadow">{row.college}</div>
//               <div className="flex items-center gap-1.5 text-white/85 text-xs mt-1.5">
//                 <MapPin size={11} /> {row.location}
//                 <span className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium ml-1">NAAC {row.naac}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="pt-12 px-6 pb-6">
//           <div className="flex items-center gap-2 mb-5">
//             <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: s.bg, color: s.color }}>
//               {s.icon} {row.status}
//             </span>
//             <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: stageConf.bg, color: stageConf.color }}>
//               {row.driveStage}
//             </span>
//             <div className="ml-auto flex gap-0.5">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-3 mb-5">
//             {[
//               { label: "Established", value: row.established },
//               { label: "Total Faculty", value: row.totalFaculty },
//               { label: "Avg Package", value: row.avgPackage },
//               { label: "Total Students", value: row.studentsCount },
//               { label: "Eligible Students", value: row.eligibleCount },
//               { label: "Eligible %", value: `${Math.round((row.eligibleCount / row.studentsCount) * 100)}%` },
//             ].map(({ label, value }) => (
//               <div key={label} className="bg-gray-50 rounded-xl p-3 border border-border">
//                 <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">{label}</div>
//                 <div className="text-sm font-bold text-foreground">{value}</div>
//               </div>
//             ))}
//           </div>

//           <div className="rounded-xl border-2 overflow-hidden mb-5" style={{ borderColor: "#0d9488" }}>
//             <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#0d9488" }}>
//               <Users size={13} className="text-white" />
//               <span className="text-white text-xs font-semibold tracking-wide uppercase">TPO Contact Details</span>
//             </div>
//             <div className="grid grid-cols-3 gap-0 bg-teal-50">
//               {[
//                 { icon: <Users size={13} />, label: "Name", value: row.tpoName },
//                 { icon: <Mail size={13} />, label: "Email", value: row.tpoEmail },
//                 { icon: <Phone size={13} />, label: "Phone", value: row.tpoPhone },
//               ].map(({ icon, label, value }) => (
//                 <div key={label} className="px-4 py-3 border-r border-teal-200 last:border-r-0">
//                   <div className="flex items-center gap-1.5 text-teal-700 text-[10px] font-semibold uppercase mb-1">
//                     <span style={{ color: "#0d9488" }}>{icon}</span>{label}
//                   </div>
//                   <div className="text-xs font-semibold text-teal-900">{value}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center justify-between">
//             <a href={`https://${row.website}`} target="_blank" rel="noreferrer"
//               className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium">
//               <ExternalLink size={13} /> {row.website}
//             </a>
//             <div className="flex gap-2">
//               <a href={`mailto:${row.tpoEmail}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-teal-300 text-teal-700 bg-teal-50 text-xs font-semibold hover:bg-teal-100 transition-all">
//                 <Mail size={13} /> Send Email
//               </a>
//               <a href={`tel:${row.tpoPhone}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}>
//                 <Phone size={13} /> Call TPO
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Drive Link Responses Page ────────────────────────────────────────────────

// function DriveResponsesPage({ onCreateDrive }: { onCreateDrive: () => void }) {
//   const [selectedDrive, setSelectedDrive] = useState(MOCK_DRIVES[0]);
//   const [activeTab, setActiveTab] = useState<"All" | ResponseStatus>("All");
//   const [driveStageFilter, setDriveStageFilter] = useState<DriveStage>("All Statuses");
//   const [stageDropdownOpen, setStageDropdownOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [driveDropdown, setDriveDropdown] = useState(false);
//   const [expandedRow, setExpandedRow] = useState<string | null>(null);
//   const [detailRow, setDetailRow] = useState<CollegeResponse | null>(null);
//   const [contactRow, setContactRow] = useState<{ row: CollegeResponse; type: "email" | "phone" } | null>(null);

//   const filtered = useMemo(() => {
//     return MOCK_RESPONSES.filter((r) => {
//       const matchTab = activeTab === "All" || r.status === activeTab;
//       const matchStage = driveStageFilter === "All Statuses" || r.driveStage === driveStageFilter;
//       const matchSearch = r.college.toLowerCase().includes(search.toLowerCase()) ||
//         r.tpoName.toLowerCase().includes(search.toLowerCase());
//       return matchTab && matchStage && matchSearch;
//     });
//   }, [activeTab, driveStageFilter, search]);

//   const counts = useMemo(() => ({
//     total: MOCK_RESPONSES.length,
//     confirmed: MOCK_RESPONSES.filter(r => r.status === "Confirmed").length,
//     shortlisted: MOCK_RESPONSES.filter(r => r.status === "Shortlisted").length,
//     pending: MOCK_RESPONSES.filter(r => r.status === "Pending").length,
//     rejected: MOCK_RESPONSES.filter(r => r.status === "Rejected").length,
//   }), []);

//   const tabs: Array<"All" | ResponseStatus> = ["All", "Shortlisted", "Confirmed", "Pending", "Rejected", "Withdrawn"];

//   return (
//     <div className="px-6 py-5 space-y-5">
//       {detailRow && <CollegeDetailModal row={detailRow} onClose={() => setDetailRow(null)} />}

//       {contactRow && (
//         <div className="fixed bottom-6 right-6 z-40 bg-white rounded-2xl shadow-2xl border-2 w-72 overflow-hidden"
//           style={{ borderColor: "#0d9488" }}>
//           <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "#0d9488" }}>
//             <div className="flex items-center gap-2 text-white text-xs font-semibold">
//               {contactRow.type === "email" ? <Mail size={13} /> : <Phone size={13} />}
//               {contactRow.type === "email" ? "Email TPO" : "Call TPO"}
//             </div>
//             <button onClick={() => setContactRow(null)}><X size={13} className="text-white/80 hover:text-white" /></button>
//           </div>
//           <div className="p-4 bg-teal-50">
//             <div className="text-xs font-bold text-teal-900 mb-0.5">{contactRow.row.tpoName}</div>
//             <div className="text-xs text-teal-700 mb-1">{contactRow.row.college}</div>
//             <div className="flex items-center gap-2 mt-3">
//               <div className="flex-1 px-3 py-2 rounded-lg bg-white border border-teal-200 text-xs font-semibold text-teal-800">
//                 {contactRow.type === "email" ? contactRow.row.tpoEmail : contactRow.row.tpoPhone}
//               </div>
//               <a href={contactRow.type === "email" ? `mailto:${contactRow.row.tpoEmail}` : `tel:${contactRow.row.tpoPhone}`}
//                 className="px-3 py-2 rounded-lg text-white text-xs font-semibold flex items-center gap-1"
//                 style={{ background: "#0d9488" }}>
//                 {contactRow.type === "email" ? <Mail size={12} /> : <Phone size={12} />}
//                 {contactRow.type === "email" ? "Open" : "Dial"}
//               </a>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="flex items-start justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Drive Link Responses</h1>
//           <p className="text-sm text-muted-foreground mt-0.5">Track and manage college responses to your campus drives</p>
//         </div>
//         <button
//           onClick={onCreateDrive}
//           className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//           style={{ background: "#2563eb" }}
//         >
//           <Plus size={15} /> New Drive
//         </button>
//       </div>

//       <div className="relative">
//         <button
//           onClick={() => setDriveDropdown(!driveDropdown)}
//           className="flex items-center gap-3 bg-white rounded-xl border border-border px-4 py-3 shadow-sm hover:border-blue-300 transition-all"
//         >
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Target size={15} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-left">
//             <div className="text-sm font-semibold text-foreground">{selectedDrive.name}</div>
//             <div className="text-[11px] text-muted-foreground">{selectedDrive.role} · {selectedDrive.mode} · Deadline {selectedDrive.date}</div>
//           </div>
//           <ChevronDown size={15} className={`ml-8 text-muted-foreground transition-transform ${driveDropdown ? "rotate-180" : ""}`} />
//         </button>
//         {driveDropdown && (
//           <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-border shadow-lg z-20 w-96">
//             {MOCK_DRIVES.map((d) => (
//               <button
//                 key={d.id}
//                 onClick={() => { setSelectedDrive(d); setDriveDropdown(false); }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all first:rounded-t-xl last:rounded-b-xl ${selectedDrive.id === d.id ? "bg-blue-50" : ""}`}
//               >
//                 <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//                   <Target size={13} style={{ color: "#2563eb" }} />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-sm font-medium text-foreground">{d.name}</div>
//                   <div className="text-[11px] text-muted-foreground">{d.role} · {d.mode}</div>
//                 </div>
//                 {selectedDrive.id === d.id && <Check size={14} className="ml-auto" style={{ color: "#2563eb" }} />}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
// <div className="grid grid-cols-4 gap-4">
//         {[
//           { label: "Total Responses", value: counts.total, icon: Inbox, color: "#2563eb", bg: "#dbeafe", delta: "+8 today", spark: KPI_SPARKLINES.total },
//           { label: "Shortlisted", value: counts.shortlisted, icon: Star, color: "#1d4ed8", bg: "#dbeafe", delta: "3 this week", spark: KPI_SPARKLINES.shortlisted },
//           { label: "Confirmed", value: counts.confirmed, icon: CheckCircle2, color: "#16a34a", bg: "#dcfce7", delta: "Ready to drive", spark: KPI_SPARKLINES.confirmed },
//           { label: "Pending Review", value: counts.pending, icon: Clock, color: "#d97706", bg: "#fef3c7", delta: "Needs action", spark: KPI_SPARKLINES.pending },
//         ].map((stat) => (
//           <div key={stat.label} className="bg-white rounded-xl p-5 border border-border shadow-sm">
//             <div className="flex items-start justify-between mb-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
//                 <stat.icon size={18} style={{ color: stat.color }} />
//               </div>
//               <div className="w-20 h-8">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={stat.spark}>
//                     <Line type="monotone" dataKey="v" stroke={stat.color} strokeWidth={2} dot={false} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//             <div className="text-3xl font-bold text-foreground mb-0.5">{stat.value}</div>
//             <div className="flex items-center justify-between">
//               <div className="text-xs text-muted-foreground">{stat.label}</div>
//               <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: stat.bg, color: stat.color }}>
//                 {stat.delta}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-[1fr_280px] gap-4">
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <div className="text-sm font-semibold text-foreground">Response Activity</div>
//               <div className="text-xs text-muted-foreground">Colleges responding over time</div>
//             </div>
//             <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
//               <TrendingUp size={12} /> +31% this week
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={160}>
//             <BarChart data={CHART_DATA} barSize={24}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
//               <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <Tooltip contentStyle={{ border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }} cursor={{ fill: "#eff6ff" }} />
//               <Bar dataKey="responses" fill="#2563eb" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="text-sm font-semibold text-foreground mb-1">Branch Distribution</div>
//           <div className="text-xs text-muted-foreground mb-3">Eligible students by branch</div>
//           <ResponsiveContainer width="100%" height={120}>
//             <PieChart>
//               <Pie data={BRANCH_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
//                 {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
//               </Pie>
//               <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
//             </PieChart>
//           </ResponsiveContainer>
//           <div className="space-y-1 mt-1">
//             {BRANCH_DATA.map((b, i) => (
//               <div key={b.name} className="flex items-center justify-between text-[10px]">
//                 <div className="flex items-center gap-1.5">
//                   <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
//                   <span className="text-muted-foreground">{b.name}</span>
//                 </div>
//                 <span className="font-semibold text-foreground">{b.value}%</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
//         <div className="px-5 pt-5 pb-3 border-b border-border">
//           <div className="flex items-center justify-between mb-3">
//             <div className="text-sm font-semibold text-foreground">College Responses</div>
//             <div className="flex items-center gap-2">
//               <div className="relative">
//                 <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search colleges..."
//                   className="pl-8 pr-3 py-1.5 rounded-lg border border-border text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-44"
//                 />
//               </div>
//               <div className="relative">
//                 <button
//                   onClick={() => setStageDropdownOpen(!stageDropdownOpen)}
//                   className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
//                   style={driveStageFilter !== "All Statuses"
//                     ? { borderColor: "#2563eb", background: "#dbeafe", color: "#2563eb" }
//                     : { borderColor: "#e5e7eb", color: "#6b7280" }}
//                 >
//                   {driveStageFilter} <ChevronDown size={11} className={stageDropdownOpen ? "rotate-180" : ""} />
//                 </button>
//                 {stageDropdownOpen && (
//                   <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-border shadow-xl z-30 w-48 py-1 overflow-hidden">
//                     {DRIVE_STAGES.map((stage) => (
//                       <button key={stage} onClick={() => { setDriveStageFilter(stage); setStageDropdownOpen(false); }}
//                         className={`w-full flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 transition-all ${driveStageFilter === stage ? "font-semibold" : ""}`}>
//                         <span>{stage}</span>
//                         {stage !== "All Statuses" && (
//                           <span className="w-2 h-2 rounded-full" style={{ background: DRIVE_STAGE_CONFIG[stage].color }} />
//                         )}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//               <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-blue-300 hover:text-blue-600 transition-all">
//                 <Download size={12} /> Export All
//               </button>
//             </div>
//           </div>
//           <div className="flex gap-1">
//             {tabs.map((tab) => {
//               const count = tab === "All" ? counts.total : MOCK_RESPONSES.filter(r => r.status === tab).length;
//               return (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${activeTab === tab ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                   style={activeTab === tab ? { background: "#2563eb" } : {}}
//                 >
//                   {tab}
//                   <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === tab ? "bg-white/20 text-white" : "bg-gray-100 text-muted-foreground"}`}>{count}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {filtered.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-16">
//             <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
//               <Inbox size={24} style={{ color: "#2563eb" }} />
//             </div>
//             <div className="text-sm font-semibold text-foreground mb-1">No colleges in this category</div>
//             <div className="text-xs text-muted-foreground">Try adjusting your filters or search query</div>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="border-b border-border bg-gray-50/60">
//                   {["College", "TPO Contact", "Students", "Eligible", "Responded On", "Status", "Actions"].map((h) => (
//                     <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filtered.map((row) => {
//                   const s = STATUS_CONFIG[row.status];
//                   const expanded = expandedRow === row.id;
//                   return (
//                     <>
//                       <tr
//                         key={row.id}
//                         onClick={() => setExpandedRow(expanded ? null : row.id)}
//                         className="border-b border-border hover:bg-blue-50/30 cursor-pointer transition-all"
//                       >
//                         <td className="px-5 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
//                               style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 55%)` }}>
//                               {row.college.slice(0, 2).toUpperCase()}
//                             </div>
//                             <div>
//                               <div className="font-semibold text-foreground text-xs">{row.college}</div>
//                               <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
//                                 <MapPin size={9} /> {row.location}
//                                 <span className="ml-1 px-1 py-0.5 rounded bg-gray-100 font-medium">NAAC {row.naac}</span>
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-medium text-foreground">{row.tpoName}</div>
//                           <div className="text-[10px] text-muted-foreground mt-0.5">{row.tpoEmail}</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.studentsCount}</div>
//                           <div className="text-[10px] text-muted-foreground">total</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.eligibleCount}</div>
//                           <div className="w-20 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
//                             <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#2563eb" }} />
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5 text-muted-foreground">{row.respondedOn}</td>
//                         <td className="px-5 py-3.5">
//                           <span className="flex items-center gap-1 w-fit px-2 py-1 rounded-full text-[11px] font-medium"
//                             style={{ background: s.bg, color: s.color }}>
//                             {s.icon} {row.status}
//                           </span>
//                         </td>
//                         <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
//                           <div className="flex items-center gap-1">
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "email" ? null : { row, type: "email" })}
//                               className="p-1.5 rounded-lg transition-all" title="Email TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "email" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Mail size={13} />
//                             </button>
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "phone" ? null : { row, type: "phone" })}
//                               className="p-1.5 rounded-lg transition-all" title="Call TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "phone" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Phone size={13} />
//                             </button>
//                             <button onClick={() => setDetailRow(row)}
//                               className="p-1.5 rounded-lg hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-all" title="View College Profile">
//                               <ExternalLink size={13} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                       {expanded && (
//                         <tr key={`${row.id}-exp`}>
//                           <td colSpan={7} className="px-0 py-0">
//                             <div className="border-b-2 border-teal-200" style={{ background: "linear-gradient(to right, #f0fdfa, #e6fffa)" }}>
//                               <div className="flex items-center gap-2 px-5 py-2 border-b border-teal-100" style={{ background: "#0d9488" }}>
//                                 <Users size={11} className="text-white" />
//                                 <span className="text-white text-[10px] font-bold uppercase tracking-widest">Additional Details — {row.college}</span>
//                               </div>
//                               <div className="px-5 py-4 grid grid-cols-5 gap-4 items-center">
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>TPO Phone</div>
//                                   <div className="text-xs font-semibold flex items-center gap-1.5 text-teal-900">
//                                     <Phone size={11} style={{ color: "#0d9488" }} /> {row.tpoPhone}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Eligible %</div>
//                                   <div className="text-xs font-semibold text-teal-900">{Math.round((row.eligibleCount / row.studentsCount) * 100)}% of total</div>
//                                   <div className="w-24 h-1.5 rounded-full mt-1.5 overflow-hidden bg-teal-100">
//                                     <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#0d9488" }} />
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Drive Stage</div>
//                                   <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
//                                     style={{ background: DRIVE_STAGE_CONFIG[row.driveStage].bg, color: DRIVE_STAGE_CONFIG[row.driveStage].color }}>
//                                     {row.driveStage}
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>College Rating</div>
//                                   <div className="flex gap-0.5">
//                                     {Array.from({ length: 5 }).map((_, i) => (
//                                       <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//                                     ))}
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center gap-2">
//                                   {row.status === "Pending" && (
//                                     <>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#2563eb" }}>Shortlist</button>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50">Reject</button>
//                                     </>
//                                   )}
//                                   {row.status === "Shortlisted" && (
//                                     <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#16a34a" }}>Confirm</button>
//                                   )}
//                                   <button onClick={() => setDetailRow(row)}
//                                     className="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all"
//                                     style={{ borderColor: "#0d9488", color: "#0d9488" }}>
//                                     <ExternalLink size={11} /> Full Profile
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}

//         <div className="px-5 py-3 border-t border-border flex items-center justify-between">
//           <span className="text-xs text-muted-foreground">Showing {filtered.length} of {MOCK_RESPONSES.length} colleges</span>
//           <div className="flex items-center gap-1">
//             {[1, 2, 3].map(p => (
//               <button key={p} className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${p === 1 ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                 style={p === 1 ? { background: "#2563eb" } : {}}>{p}</button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Sidebar ─────────────────────────────────────────────────────────────────

// function Sidebar({ activePage, setActivePage }: { activePage: Page; setActivePage: (v: Page) => void }) {
//   const nav = [
//     { section: "OVERVIEW", items: [{ id: "dashboard" as Page, icon: LayoutDashboard, label: "Dashboard" }] },
//     {
//       section: "TALENT SEARCH",
//       items: [
//         { id: "campus-drive" as Page, icon: Link2, label: "Campus Drive Link" },
//         { id: "drive-responses" as Page, icon: FileText, label: "Drive Link Responses" },
//         { id: "job-post" as Page, icon: Briefcase, label: "Job Post Link" },
//         { id: "job-responses" as Page, icon: MessageSquare, label: "Job Post Responses" },
//       ],
//     },
//     {
//       section: "COLLEGE CONNECT",
//       items: [
//         { id: "outbound" as Page, icon: Building2, label: "College Outbound Links" },
//         { id: "profiles" as Page, icon: Users, label: "College Profiles" },
//         { id: "hiring-requests" as Page, icon: MessageSquare, label: "Hiring Requests" },
//       ],
//     },
//   ];

//   return (
//     <aside className="w-60 flex-shrink-0 flex flex-col h-full relative overflow-hidden"
//       style={{ background: "linear-gradient(180deg, #1e3a8a 0%, #1e3a8a 40%, #1e40af 100%)" }}>
//       <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
//         style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }} />
//       <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full opacity-30 blur-3xl"
//         style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 70%)" }} />
//       <div className="relative px-5 py-4 border-b border-white/10">
//         <div className="flex items-center gap-2.5">
//           <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 ring-1 ring-white/20"
//             style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}>
//             <Zap size={18} className="text-white drop-shadow" />
//           </div>
//           <div>
//             <div className="text-white font-bold text-sm leading-tight tracking-tight">TPObridge</div>
//             <div className="text-white/50 text-[10px]">Campus Placements Platform</div>
//           </div>
//         </div>
//       </div>
//       <nav className="relative flex-1 overflow-y-auto py-3 px-2">
//         {nav.map((group) => (
//           <div key={group.section} className="mb-4">
//             <div className="px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40 uppercase mb-1">{group.section}</div>
//             {group.items.map((item) => {
//               const active = activePage === item.id;
//               return (
//                 <button key={item.id} onClick={() => setActivePage(item.id)}
//                   className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all mb-0.5 relative ${active ? "text-white font-medium shadow-lg shadow-blue-900/40" : "text-white/55 hover:text-white hover:bg-white/5 hover:translate-x-0.5"}`}
//                   style={active ? { background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)" } : {}}>
//                   {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-white/80" />}
//                   <item.icon size={15} className={active ? "" : "group-hover:scale-110 transition-transform"} />
//                   <span>{item.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         ))}
//       </nav>
//       <div className="relative mx-3 mb-3 rounded-xl p-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.25), rgba(236,72,153,0.15))" }}>
//         <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/90 tracking-wider mb-1">
//           <Star size={11} className="text-yellow-300" /> PRO TIP
//         </div>
//         <div className="text-[11px] text-white/70 leading-snug">Launch a drive in &lt;2 min. Use templates from the Messages step.</div>
//       </div>
//       <div className="relative px-2 pb-4 border-t border-white/10 pt-3">
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all mb-1">
//           <HelpCircle size={14} /> Need Help? Guides &amp; FAQs
//         </button>
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all">
//           <LogOut size={14} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }

// // ─── Top Header ──────────────────────────────────────────────────────────────

// function Header() {
//   return (
//     <header className="h-14 flex items-center justify-between px-6 bg-white/80 backdrop-blur-xl border-b border-border relative z-10">
//       <div className="flex items-center gap-3">
//         <button className="text-muted-foreground hover:text-foreground transition-colors">
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//             <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
//           </svg>
//         </button>
//         <span className="font-semibold text-foreground text-sm">Recruiter Portal</span>
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
//           style={{ background: "linear-gradient(90deg, #2563eb, #9333ea)" }}>EMPLOYER</span>
//         <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
//           <Award size={12} /> Top 5% recruiter this month
//         </div>
//       </div>
//       <div className="flex items-center gap-3">
//         <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-200 shadow-sm" style={{ background: "linear-gradient(90deg,#dcfce7,#bbf7d0)", color: "#15803d" }}>
//           <Check size={12} strokeWidth={3} /> KYC VERIFIED
//         </div>
//         <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
//           <Bell size={16} />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
//         </button>
//         <div className="flex items-center gap-2 pl-3 border-l border-border">
//           <div className="text-right">
//             <div className="text-xs font-semibold text-foreground">New Recruiter</div>
//             <div className="text-[10px] text-muted-foreground">srikanth.anisam@tpobridge.com</div>
//           </div>
//           <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white"
//             style={{ background: "linear-gradient(135deg, #2563eb, #9333ea)" }}>S</div>
//         </div>
//       </div>
//     </header>
//   );
// }

// // ─── Hero Stats Banner ───────────────────────────────────────────────────────

// function HeroStatsBanner() {
//   const stats = [
//     { label: "Active Drives", value: "12", delta: "+3 this week", icon: Target, from: "#2563eb", to: "#3b82f6" },
//     { label: "Applicants", value: "1,284", delta: "+182 today", icon: Users, from: "#9333ea", to: "#3b82f6" },
//     { label: "Offers Made", value: "96", delta: "+11 this week", icon: Award, from: "#f59e0b", to: "#ef4444" },
//     { label: "Success Rate", value: "87%", delta: "▲ 4.2%", icon: TrendingUp, from: "#10b981", to: "#06b6d4" },
//   ];
//   return (
//     <div className="relative mx-6 mt-5 mb-1 rounded-2xl overflow-hidden border border-white/40 shadow-xl"
//       style={{ background: "linear-gradient(120deg,#1e3a8a 0%,#1e3a8a 45%,#1e40af 100%)" }}>
//       <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #2563eb 0%, transparent 40%), radial-gradient(circle at 80% 60%, #9333ea 0%, transparent 45%)" }} />
//       <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
//       <div className="relative px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
//         <div className="max-w-xl">
//           <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/90 text-[11px] font-semibold tracking-wide mb-2">
//             <Zap size={11} className="text-yellow-300" /> RECRUITER DASHBOARD
//           </div>
//           <h1 className="text-white text-2xl font-bold tracking-tight">Hire smarter from 500+ campuses</h1>
//           <p className="text-white/70 text-sm mt-1">Launch drives, manage TPO conversations, and track every offer — all in one place.</p>
//         </div>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:min-w-[560px]">
//           {stats.map((s) => (
//             <div key={s.label} className="group relative rounded-xl p-3 bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-all hover:-translate-y-0.5">
//               <div className="flex items-center justify-between mb-1.5">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
//                   style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}>
//                   <s.icon size={15} className="text-white" />
//                 </div>
//                 <span className="text-[10px] text-white/70 font-medium">{s.delta}</span>
//               </div>
//               <div className="text-white text-xl font-bold leading-none">{s.value}</div>
//               <div className="text-white/60 text-[11px] mt-1">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step Progress Bar ────────────────────────────────────────────────────────

// function StepBar({ step }: { step: Step }) {
//   const steps = [
//     { n: 1, label: "Drive Details" },
//     { n: 2, label: "Requirements" },
//     { n: 3, label: "Messages" },
//     { n: 4, label: "Drive Summary" },
//   ];
//   return (
//     <div className="flex items-center w-full bg-white rounded-xl border border-border px-6 py-3 shadow-sm">
//       {steps.map((s, i) => {
//         const done = step > s.n;
//         const active = step === s.n;
//         return (
//           <div key={s.n} className="flex items-center flex-1 last:flex-none">
//             <div className="flex items-center gap-2">
//               <span
//                 className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border-2 transition-all ${
//                   done ? "border-green-500 bg-green-500 text-white"
//                   : active ? "text-white border-transparent"
//                   : "border-gray-300 bg-white text-gray-400"
//                 }`}
//                 style={active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//               >
//                 {done ? <Check size={11} strokeWidth={3} /> : s.n}
//               </span>
//               <span className={`text-sm whitespace-nowrap ${done ? "text-green-600 font-medium" : active ? "text-gray-900 font-semibold" : "text-gray-400 font-medium"}`}>
//                 {s.label}
//               </span>
//             </div>
//             {i < steps.length - 1 && (
//               <div className="flex-1 h-px mx-3 min-w-[20px]" style={{ background: done ? "#22c55e" : "#e5e7eb" }} />
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Live Preview Panel (Steps 2 & 3 only) ───────────────────────────────────

// function LivePreview({ step, drive, requirements }: { step: Step; drive: DriveDetails; requirements: Requirement[] }) {
//   const req = requirements[0];
//   if (step === 2) {
//     return (
//       <div className="w-64 flex-shrink-0">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">THIS IS HOW TPOs WILL SEE IT</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border">
//             <div className="flex items-center gap-1.5 mb-2">
//               <div className="w-6 h-6 rounded bg-gray-200" />
//               <div>
//                 <div className="text-xs font-semibold">{req?.roleTitle || "Software Engineer"}</div>
//                 <div className="flex gap-1 mt-0.5">
//                   <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-100 text-blue-700">{req?.employmentType || "Full-time"}</span>
//                   <span className="px-1.5 py-0.5 rounded text-[9px] text-muted-foreground border border-border">{req?.yearOfPassing[0] || "2026"}</span>
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-1 text-[10px]">
//               {[["Job Type", req?.employmentType || "Full-time"], ["CTC / Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"]].map(([label, val]) => (
//                 <div key={label} className="flex justify-between">
//                   <span className="text-muted-foreground">{label}</span>
//                   <span className="font-medium">{val}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-2 pt-2 border-t border-border">
//               <div className="text-[9px] text-muted-foreground mb-1">Eligible Branches ({req?.eligibleBranches.length || 4})</div>
//               <div className="flex flex-wrap gap-1">
//                 {(req?.eligibleBranches || ["CSE", "IT", "ECE", "Mechanical"]).slice(0, 4).map(b => (
//                   <span key={b} className="flex items-center gap-1 text-[9px] text-foreground">
//                     <span className="w-1.5 h-1.5 rounded-full bg-green-400" />{b}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="mt-3 p-2 rounded-lg" style={{ background: "#dbeafe" }}>
//             <div className="text-[10px] font-semibold" style={{ color: "#2563eb" }}>COLLEGES MATCHING CRITERIA</div>
//             <div className="text-2xl font-bold mt-1" style={{ color: "#2563eb" }}>245 <span className="text-sm font-normal">(estimated)</span></div>
//           </div>
//         </div>
//       </div>
//     );
//   }
//   if (step === 3) {
//     return (
//       <div className="w-64 flex-shrink-0 space-y-3">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">WHAT TPOs WILL SEE</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border text-[10px] space-y-1.5">
//             <div className="font-semibold text-xs">TPObridge</div>
//             <div className="text-muted-foreground">We are excited to announce our hiring drive for {req?.roleTitle || "Software Engineer"}...</div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="text-xs font-semibold mb-3">Drive Summary</div>
//           {[["Company", drive.companyName || "TPObridge"], ["Role", req?.roleTitle || "Software Engineer"], ["CTC/Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"], ["Eligible Colleges (Est.)", "245"], ["Response Deadline", drive.responseDeadline || "25 June 2026"]].map(([label, val]) => (
//             <div key={label} className="flex justify-between text-[10px] py-0.5">
//               <span className="text-muted-foreground">{label}</span>
//               <span className="font-medium">{val}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }
//   // Step 1: no side panel (removed)
//   return null;
// }

// // ─── Step 1: Drive Details ────────────────────────────────────────────────────

// function Step1({ drive, setDrive }: { drive: DriveDetails; setDrive: (d: DriveDetails) => void }) {
//   const fileRef = useRef<HTMLInputElement>(null);
//   const update = (key: keyof DriveDetails, val: string | null) => setDrive({ ...drive, [key]: val });
//   const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => update("logo", reader.result as string);
//     reader.readAsDataURL(file);
//   };
//   return (
//     <div className="space-y-4">
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <Building2 size={12} />
//           </div>
//           <h3 className="font-semibold text-foreground">Company & Drive Information</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Logo</label>
//             <div onClick={() => fileRef.current?.click()}
//               className="w-full h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               {drive.logo ? (
//                 <img src={drive.logo} className="w-full h-full object-contain rounded-xl p-2" alt="logo" />
//               ) : (
//                 <>
//                   <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1" style={{ background: "#dbeafe" }}>
//                     <Upload size={14} style={{ color: "#2563eb" }} />
//                   </div>
//                   <span className="text-[10px] text-muted-foreground text-center">Upload Logo<br />PNG or JPG · Square</span>
//                 </>
//               )}
//             </div>
//             <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Name</label>
//             <input value={drive.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Company Pending"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Name <span className="text-red-400">*</span></label>
//           <input value={drive.driveName} onChange={(e) => update("driveName", e.target.value)} placeholder="Enter drive name"
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
//             Company Description <span className="text-[10px] text-muted-foreground font-normal">(will be pre-filled for future drives)</span>
//           </label>
//           <textarea value={drive.companyDescription} onChange={(e) => update("companyDescription", e.target.value)} rows={3}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
//           </div>
//           <h3 className="font-semibold text-foreground">Location & Mode</h3>
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Mode <span className="text-red-400">*</span></label>
//         <div className="flex flex-wrap gap-3 mb-5">
//           {(["On-campus", "Virtual", "Hybrid"] as DriveMode[]).map((m) => (
//             <button key={m} onClick={() => update("driveMode", m)}
//               className={`px-8 py-3.5 rounded-xl text-sm font-semibold transition-all text-center ${drive.driveMode === m ? "text-white shadow-md" : "bg-white border border-border text-muted-foreground hover:border-blue-300"}`}
//               style={drive.driveMode === m ? { background: "#2563eb" } : {}}>
//               {m}
//             </button>
//           ))}
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Response Deadline <span className="text-red-400">*</span></label>
//         <div className="relative w-60">
//           <input type="date" value={drive.responseDeadline} onChange={(e) => update("responseDeadline", e.target.value)}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           <p className="text-[10px] text-muted-foreground mt-1">TPO responses will stop being accepted after this date.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 2: Requirements ─────────────────────────────────────────────────────

// function Step2({ requirements, setRequirements }: { requirements: Requirement[]; setRequirements: (r: Requirement[]) => void }) {
//   const [activeReq, setActiveReq] = useState(0);
//   const updateReq = (idx: number, patch: Partial<Requirement>) =>
//     setRequirements(requirements.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
//   const toggleItem = (idx: number, field: "yearOfPassing" | "eligibleBranches" | "degreeTypes", val: string) => {
//     const arr = requirements[idx][field];
//     updateReq(idx, { [field]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] });
//   };
//   const req = requirements[activeReq] || requirements[0];
//   return (
//     <div className="space-y-4">
//       <div className="flex items-center gap-2 flex-wrap">
//         {requirements.map((r, i) => (
//           <button key={r.id} onClick={() => setActiveReq(i)}
//             className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${activeReq === i ? "border-blue-300 bg-blue-50 text-blue-700" : "border-border bg-white text-muted-foreground hover:border-blue-200"}`}>
//             Requirement #{i + 1}
//             {r.roleTitle && <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "#dbeafe", color: "#2563eb" }}>{r.roleTitle}</span>}
//           </button>
//         ))}
//         <button onClick={() => { setRequirements([...requirements, defaultRequirement()]); setActiveReq(requirements.length); }}
//           className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-dashed border-border text-muted-foreground hover:border-blue-400 hover:text-blue-600 transition-all">
//           <Plus size={13} /> Add Role
//         </button>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Briefcase size={12} /></div>
//           <h3 className="font-semibold">Role Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Role / Job Title <span className="text-red-400">*</span></label>
//             <input value={req.roleTitle} onChange={(e) => updateReq(activeReq, { roleTitle: e.target.value })} placeholder="e.g. Software Engineer"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Employment Type <span className="text-red-400">*</span></label>
//             <div className="flex gap-2">
//               {(["Full-time", "Internship", "Both"] as EmploymentType[]).map((t) => (
//                 <button key={t} onClick={() => updateReq(activeReq, { employmentType: t })}
//                   className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${req.employmentType === t ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                   style={req.employmentType === t ? { background: "#2563eb" } : {}}>{t}</button>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">CTC / Stipend</label>
//             <div className="relative">
//               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">₹</span>
//               <input value={req.ctcStipend} onChange={(e) => updateReq(activeReq, { ctcStipend: e.target.value })} placeholder="e.g. 4.5 LPA"
//                 className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//             </div>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Candidates Needed (N) <span className="text-red-400">*</span></label>
//             <input value={req.candidatesNeeded} onChange={(e) => updateReq(activeReq, { candidatesNeeded: e.target.value })} placeholder="e.g. 50"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Users size={12} /></div>
//           <h3 className="font-semibold">Eligibility Criteria</h3>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Year of Passing (YOP) <span className="text-red-400">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {PASSING_YEARS.map((y) => (
//               <button key={y} onClick={() => toggleItem(activeReq, "yearOfPassing", y)}
//                 className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${req.yearOfPassing.includes(y) ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                 style={req.yearOfPassing.includes(y) ? { background: "#2563eb" } : {}}>{y}</button>
//             ))}
//           </div>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Eligible Branches</label>
//           <div className="flex flex-wrap gap-2">
//             {req.eligibleBranches.map((b) => (
//               <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {b}<button onClick={() => toggleItem(activeReq, "eligibleBranches", b)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Branches
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_BRANCHES.filter(b => !req.eligibleBranches.includes(b)).map(b => (
//                   <button key={b} onClick={() => toggleItem(activeReq, "eligibleBranches", b)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{b}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div>
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Degree Type</label>
//           <div className="flex flex-wrap gap-2">
//             {req.degreeTypes.map((d) => (
//               <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {d}<button onClick={() => toggleItem(activeReq, "degreeTypes", d)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Degree Type
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_DEGREES.filter(d => !req.degreeTypes.includes(d)).map(d => (
//                   <button key={d} onClick={() => toggleItem(activeReq, "degreeTypes", d)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{d}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Academic Requirements</h3>
//         </div>
//         <div className="grid grid-cols-3 gap-4 mb-4">
//           {[{ label: "Min CGPA", field: "minCGPA" as const }, { label: "Backlogs", field: "backlogs" as const }, { label: "Year Gap Policy", field: "yearGapPolicy" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "Allowed", "Not Allowed", "6.0", "6.5", "7.0", "7.5", "8.0"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//             </div>
//           ))}
//         </div>
//         <div className="grid grid-cols-3 gap-4">
//           {[{ label: "Min 10th %", field: "min10th" as const }, { label: "Min 12th %", field: "min12th" as const }, { label: "Min Diploma %", field: "minDiploma" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "50%", "55%", "60%", "65%", "70%", "75%", "80%"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//            </div>
//           ))}
//         </div>
//       </div>

//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Additional Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Job Description (2–3 lines)</label>
//             <textarea
//               value={req.jobDescription}
//               onChange={(e) => updateReq(activeReq, { jobDescription: e.target.value })}
//               placeholder="Brief role description..."
//               rows={3}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Upload JD File (PDF, DOC, DOCX)</label>
//             <label className="w-full h-[88px] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               <Upload size={14} style={{ color: "#2563eb" }} />
//               <span className="text-xs mt-1" style={{ color: "#2563eb" }}>
//                 {req.jdFileName ? req.jdFileName : "Choose file or drag and drop"}
//               </span>
//               <span className="text-[10px] text-muted-foreground mt-0.5">Max size 10 MB</span>
//               <input
//                 type="file"
//                 accept=".pdf,.doc,.docx"
//                 className="hidden"
//                 onChange={(e) => updateReq(activeReq, { jdFileName: e.target.files?.[0]?.name || null })}
//               />
//             </label>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">CTC / Stipend Details</label>
//             <input
//               value={req.ctcStipend}
//               onChange={(e) => updateReq(activeReq, { ctcStipend: e.target.value })}
//               placeholder="e.g. 4.5 LPA (Fixed) + Variable"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Candidates Needed (*)</label>
//             <input
//               value={req.candidatesNeeded}
//               onChange={(e) => updateReq(activeReq, { candidatesNeeded: e.target.value })}
//               placeholder="e.g. 50"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// type MessageKey = "preForm" | "postSubmission" | "whatNext";
// interface Messages { preForm: string; postSubmission: string; whatNext: string; }

// function Step3({ messages, setMessages, drive, req }: {
//   messages: Messages;
//   setMessages: (m: Messages) => void;
//   drive: DriveDetails;
//   req: Requirement;
// }) {
//   const [editingMsg, setEditingMsg] = useState<MessageKey | null>(null);
//   const [tones, setTones] = useState<Record<MessageKey, string>>({
//     preForm: "Professional", postSubmission: "Professional", whatNext: "Professional",
//   });

//   const companyName = drive.companyName || "Company Pending";
//   const driveName = drive.driveName || "jhfwejk";
//   const roleName = req.roleTitle || "Software Engineer";
//   const deadline = drive.responseDeadline || "2026-06-24";

//   const defaultMessages: Record<MessageKey, string> = {
//     preForm: `Dear <College Name>,\n\nWe are excited to announce our hiring drive for ${roleName}. We are looking for talented and passionate students from your esteemed institution to join ${companyName} and be a part of our growth journey.\n\nPlease fill out the interest form to help us know more about your college and student strength.`,
//     postSubmission: `Thank you, <TPO Name>!\n\nWe've received your submission for ${driveName}. Our team will review it within 48 hours and get back to you shortly.`,
//     whatNext: `Our team will review all responses by ${deadline}.\n\nShortlisted colleges will receive an email with drive dates and further details.\n\nFor queries, reach out to us at support@${companyName.toLowerCase().replace(/\s+/g, "")}.com`,
//   };

//   const getValue = (key: MessageKey) => messages[key] || defaultMessages[key];

//   const msgDefs = [
//     { key: "preForm" as MessageKey, num: 1, label: "Pre-Form Introduction Message", subtitle: "Shown before TPO fills the form" },
//     { key: "postSubmission" as MessageKey, num: 2, label: "Post-Submission Confirmation Message", subtitle: "Shown after TPO submits the form" },
//     { key: "whatNext" as MessageKey, num: 3, label: "What Happens Next", subtitle: "Shown to set expectations for the next steps" },
//   ];

//   const TONES = ["Professional", "Friendly", "Urgent"];

//   const timelineSteps = [
//     { label: "Pre-Form\nIntroduction", active: true },
//     { label: "Form\nSubmission", active: false },
//     { label: "Drive\nConfirmation", active: false },
//     { label: "Shortlisting &\nEmailing", active: false },
//     { label: "Drive\nInvitation", active: false },
//   ];

//   return (
//     <div className="space-y-4">
//       {/* Message Timeline Card */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-4">Message Timeline</div>
//         <div className="flex items-start gap-0">
//           {timelineSteps.map((t, i) => (
//             <div key={i} className="flex items-start flex-1 last:flex-none">
//               <div className="flex flex-col items-center flex-shrink-0">
//                 {/* Circle */}
//                 <div
//                   className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
//                     t.active ? "border-transparent" : "border-gray-200 bg-white"
//                   }`}
//                   style={t.active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//                 >
//                   {t.active ? (
//                     <Check size={13} className="text-white" strokeWidth={3} />
//                   ) : (
//                     <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
//                   )}
//                 </div>
//                 {/* Label */}
//                 <div className={`text-[10px] text-center mt-1.5 leading-tight whitespace-pre-line font-medium ${t.active ? "text-gray-800" : "text-gray-400"}`}>
//                   {t.label}
//                 </div>
//               </div>
//               {/* Connector line */}
//               {i < timelineSteps.length - 1 && (
//                 <div className="flex-1 h-px mt-3.5 mx-1" style={{ background: "#e5e7eb" }} />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Message Builder */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-1">Message Builder</div>
//         <p className="text-xs text-gray-500 mb-5">
//           Craft clear and engaging messages for TPOs. Use tokens like{" "}
//           <code className="px-1.5 py-0.5 rounded text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-100">
//             {"{{college_name}}"}
//           </code>{" "}
//           for personalization.
//         </p>

//         <div className="space-y-4">
//           {msgDefs.map((msg) => {
//             const isEditing = editingMsg === msg.key;
//             const charCount = getValue(msg.key).length;

//             return (
//               <div key={msg.key} className="rounded-xl border border-gray-200 overflow-hidden">
//                 <div className="grid grid-cols-[240px_1fr] divide-x divide-gray-100">
//                   {/* LEFT — number + label + subtitle only */}
//                   <div className="px-5 py-5 flex flex-col gap-2">
//                     <div className="flex items-start gap-3">
//                       <span
//                         className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
//                         style={{ background: "#2563eb" }}
//                       >
//                         {msg.num}
//                       </span>
//                       <div>
//                         <div className="text-sm font-semibold text-gray-900">{msg.label}</div>
//                         <div className="text-[11px] text-gray-400 mt-0.5">{msg.subtitle}</div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* RIGHT — Edit button, message, tone row */}
//                   <div className="px-5 py-5 flex flex-col gap-3">
//                     {/* Edit button top right */}
//                     <div className="flex justify-end">
//                       <button
//                         onClick={() => setEditingMsg(isEditing ? null : msg.key)}
//                         className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
//                       >
//                         <Edit3 size={12} /> {isEditing ? "Done" : "Edit"}
//                       </button>
//                     </div>

//                     {/* Message content or textarea */}
//                     {isEditing ? (
//                       <>
//                         <textarea
//                           value={getValue(msg.key)}
//                           onChange={(e) => setMessages({ ...messages, [msg.key]: e.target.value })}
//                           rows={5}
//                           className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none font-normal"
//                         />
//                         <div className="flex flex-wrap gap-1.5">
//                           {["{{college_name}}", "{{tpo_name}}", "{{drive_name}}", "{{response_deadline}}", "{{company_name}}"].map(tok => (
//                             <button
//                               key={tok}
//                               onClick={() => setMessages({ ...messages, [msg.key]: getValue(msg.key) + " " + tok })}
//                               className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
//                             >
//                               {tok}
//                             </button>
//                           ))}
//                         </div>
//                       </>
//                     ) : (
//                       <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
//                         {getValue(msg.key)}
//                       </div>
//                     )}

//                     {/* Bottom row — tone buttons left, char count right */}
//                     <div className="flex items-center justify-between mt-auto pt-2">
//                       <div className="flex items-center gap-2">
//                         {TONES.map((tone) => {
//                           const active = tones[msg.key] === tone;
//                           return (
//                             <button
//                               key={tone}
//                               onClick={() => setTones({ ...tones, [msg.key]: tone })}
//                               className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
//                                 active
//                                   ? "text-white border-transparent"
//                                   : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"
//                               }`}
//                               style={active ? { background: "#2563eb" } : {}}
//                             >
//                               {tone}
//                             </button>
//                           );
//                         })}
//                       </div>
//                       <div className="text-[11px] text-gray-400 font-medium">{charCount} / 288</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 4: Drive Summary ────────────────────────────────────────────────────

// function Step4({ drive, requirements }: { drive: DriveDetails; requirements: Requirement[] }) {
//   const [contactName, setContactName] = useState("Rahul Sharma – Talent Acquisition Manager");
//   const [contactEmail, setContactEmail] = useState("rahul@company.com");
//   const [showContact, setShowContact] = useState(true);
//   const [linkGenerated, setLinkGenerated] = useState(false);
//   const [showPreview, setShowPreview] = useState(false);

//   const overviewFields = [
//     { icon: <Building2 size={16} style={{ color: "#2563eb" }} />, label: "Company", value: drive.companyName || "TPObridge" },
//     { icon: <FileText size={16} style={{ color: "#2563eb" }} />, label: "Drive Name", value: drive.driveName || "—" },
//     { icon: <Users size={16} style={{ color: "#2563eb" }} />, label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, label: "Mode", value: drive.driveMode || "On-campus" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Deadline", value: drive.responseDeadline || "—" },
//     { icon: <MapPin size={16} style={{ color: "#2563eb" }} />, label: "States", value: "All India" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Months", value: "TBD" },
//     { icon: <Briefcase size={16} style={{ color: "#2563eb" }} />, label: "Requirements", value: `${requirements.length} role${requirements.length > 1 ? "s" : ""}` },
//   ];

//  const req = requirements[0];

//   return (
//     <div className="space-y-5">

//       {/* ── Preview Form Modal ─────────────────────────────────────────── */}
//       {showPreview && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//           style={{ background: "rgba(15,10,40,0.55)" }}
//           onClick={() => setShowPreview(false)}
//         >
//           <div
//             className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
//             style={{ maxHeight: "90vh" }}
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div
//               className="relative px-6 py-5 flex-shrink-0"
//               style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}
//             >
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
//               >
//                 <X size={14} className="text-white" />
//               </button>
//               <div className="flex items-center gap-4">
//                 {drive.logo ? (
//                   <img src={drive.logo} className="w-14 h-14 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
//                 ) : (
//                   <div className="w-14 h-14 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-xl"
//                     style={{ background: "rgba(255,255,255,0.15)" }}>
//                     {(drive.companyName || "T").charAt(0)}
//                   </div>
//                 )}
//                 <div>
//                   <div className="text-white font-bold text-xl leading-tight">{drive.companyName || "TPObridge"}</div>
//                   <div className="text-white/70 text-xs mt-1">{drive.driveName || "Campus Drive"}</div>
//                   <div className="flex items-center gap-2 mt-2">
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline || "—"}</span>
//                   </div>
//                 </div>
//               </div>
//               {/* TPO form label */}
//               <div className="mt-4 flex items-center gap-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
//                 <span className="text-white/80 text-[11px] font-medium">This is how TPOs will see your drive form</span>
//               </div>
//             </div>

//             {/* Scrollable body */}
//             <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

//               {/* Company Description */}
//               {drive.companyDescription && (
//                 <div className="rounded-xl border border-border p-4 bg-gray-50">
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
//                   <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
//                 </div>
//               )}

//               {/* Role cards */}
//               {requirements.map((r, idx) => (
//                 <div key={r.id} className="rounded-xl border border-border overflow-hidden">
//                   {/* Role header */}
//                   <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
//                     <div className="flex items-center gap-2">
//                       <Briefcase size={14} style={{ color: "#2563eb" }} />
//                       <span className="text-sm font-bold" style={{ color: "#2563eb" }}>
//                         Role {idx + 1}: {r.roleTitle || "Untitled Role"}
//                       </span>
//                     </div>
//                     <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>
//                       {r.employmentType}
//                     </span>
//                   </div>

//                   <div className="p-5 space-y-4">
//                     {/* Key stats row */}
//                     <div className="grid grid-cols-3 gap-3">
//                       {[
//                         { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
//                         { label: "Openings", value: r.candidatesNeeded || "—" },
//                         { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
//                       ].map(({ label, value }) => (
//                         <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
//                           <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
//                           <div className="text-sm font-bold text-gray-900">{value}</div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Eligible Branches */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.eligibleBranches.map(b => (
//                           <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Degree Types */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Degree Types</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.degreeTypes.map(d => (
//                           <span key={d} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{d}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Academic Requirements */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
//                       <div className="grid grid-cols-3 gap-2">
//                         {[
//                           { label: "Min CGPA", value: r.minCGPA },
//                           { label: "Backlogs", value: r.backlogs },
//                           { label: "Year Gap", value: r.yearGapPolicy },
//                           { label: "Min 10th %", value: r.min10th },
//                           { label: "Min 12th %", value: r.min12th },
//                           { label: "Min Diploma %", value: r.minDiploma },
//                         ].map(({ label, value }) => (
//                           <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
//                             <span className="text-gray-500 font-semibold">{label}</span>
//                             <span className="font-bold text-gray-900">{value}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* TPO Interest Form Fields */}
//               <div className="rounded-xl border border-border overflow-hidden">
//                 <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
//                   <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
//                   <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields that TPOs will fill when responding</div>
//                 </div>
//                 <div className="p-5 space-y-3">
//                   {[
//                     { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
//                     { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
//                     { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
//                     { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
//                     { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
//                     { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
//                   ].map(({ label, placeholder, required }) => (
//                     <div key={label}>
//                       <label className="text-xs font-bold text-gray-600 block mb-1">
//                         {label} {required && <span className="text-red-500">*</span>}
//                       </label>
//                       <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">
//                         {placeholder}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>

//             {/* Modal Footer */}
//             <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
//               <span className="text-xs text-gray-500 font-medium">Preview only — TPOs see this when they open your drive link</span>
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 Close Preview
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Drive Overview */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">Drive Overview</div>
//             <div className="text-[11px] text-gray-400">All the key details of your drive at a glance.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-4 gap-4">
//           {overviewFields.map(({ icon, label, value }) => (
//             <div key={label} className="flex flex-col gap-2">
//               <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
//                 {icon} {label}
//               </div>
//               <div className="text-sm font-semibold text-gray-900">{value}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Preview & Share */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Eye size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-sm font-semibold text-gray-900">Preview & Share</div>
//         </div>
//         <div className="grid grid-cols-2 gap-4">
//           {/* Preview Form */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Preview Form</div>
//             <div className="text-[11px] text-gray-400 mb-4">See how the application form will appear to TPOs.</div>
//             <button
//               onClick={() => setShowPreview(true)}
//               className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
//               <Eye size={14} /> Preview Form
//             </button>
//           </div>
//           {/* Generate Drive Link */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Generate Drive Link</div>
//             <div className="text-[11px] text-gray-400 mb-4">Generate and share your drive link with TPOs.</div>
//             {linkGenerated ? (
//               <div className="space-y-2">
//                 <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs font-mono text-gray-600 truncate">
//                   https://tpo.app/campus/{(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026
//                 </div>
//                 <button
//                   onClick={() => navigator.clipboard?.writeText(`https://tpo.app/campus/${(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026`)}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-all"
//                 >
//                   <Copy size={13} /> Copy Link
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => setLinkGenerated(true)}
//                 className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={14} /> Generate Drive Link
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Recruiter Contact Information */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-1">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Users size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">
//               Recruiter Contact Information <span className="text-[11px] text-gray-400 font-normal">(Optional)</span>
//             </div>
//             <div className="text-[11px] text-gray-400">These details will be visible to shortlisted colleges.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mt-5">
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Person Name &amp; Role <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactName}
//               onChange={(e) => setContactName(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Email <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactEmail}
//               onChange={(e) => setContactEmail(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//         </div>
//         <label className="flex items-center gap-2 mt-4 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={showContact}
//             onChange={(e) => setShowContact(e.target.checked)}
//             className="w-4 h-4 rounded accent-purple-600"
//           />
//           <span className="text-xs text-gray-600 font-medium">Show contact details to shortlisted colleges</span>
//         </label>
//       </div>
//     </div>
//   );
// }
// // ─── Campus Drive Wizard ──────────────────────────────────────────────────────

// function CampusDriveWizard({ onViewResponses, onLaunch }: { onViewResponses: () => void; onLaunch: (drive: DriveDetails, requirements: Requirement[]) => void }) {
//   const [step, setStep] = useState<Step>(1);
//   const [savedDraft, setSavedDraft] = useState(false);
//   const [showLinksModal, setShowLinksModal] = useState(false);
//   const [drive, setDrive] = useState<DriveDetails>({
//     companyName: "Company Pending", driveName: "", companyDescription: "TPObridge is a SaaS platform for Employers and Colleges to connect for seamless campus hiring!",
//     driveMode: "On-campus", responseDeadline: "", logo: null,
//   });
//   const [requirements, setRequirements] = useState<Requirement[]>([defaultRequirement()]);
//   const [messages, setMessages] = useState<Messages>({ preForm: "", postSubmission: "", whatNext: "" });

//   const stepTitles: Record<Step, { title: string; subtitle: string }> = {
//     1: { title: "Campus Drive Creation", subtitle: "Create and configure your hiring drive" },
//     2: { title: "Job Requirements", subtitle: "Add one or more roles for this drive. TPOs respond to all roles in one form." },
//     3: { title: "TPO Messages", subtitle: "Write messages that TPOs will see. Use tokens like {{college_name}} for personalization." },
//     4: { title: "Drive Summary", subtitle: "Review your drive before launching." },
//   };

//   const handleSaveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

//   return (
//     <>
//       {/* My Created Links modal */}
//       {showLinksModal && <MyCreatedLinksModal onClose={() => setShowLinksModal(false)} />}

//       <div className="px-6 py-5">
//         <button onClick={() => step > 1 && setStep((step - 1) as Step)}
//           className={`flex items-center gap-1.5 text-sm mb-3 transition-all ${step > 1 ? "text-blue-600 hover:text-blue-800" : "opacity-0 pointer-events-none"}`}>
//           <ArrowLeft size={14} /> Back to {step === 2 ? "Drive Details" : step === 3 ? "Requirements" : "Messages"}
//         </button>

//         {/* Page header — with My Created Links button on Step 1 */}
//         <div className="flex items-center justify-between mb-5">
//           <div>
//             <h1 className="text-2xl font-bold text-foreground">{stepTitles[step].title}</h1>
//             <p className="text-sm text-muted-foreground mt-0.5">{stepTitles[step].subtitle}</p>
//           </div>
//           <div className="flex items-center gap-3">
//             {/* My Created Links button — only on Step 1 (Drive Details) */}
//             {step === 1 && (
//               <button
//                 onClick={() => setShowLinksModal(true)}
//                 className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={15} /> My Created Links
//               </button>
//             )}
//             <span className="text-xs text-muted-foreground">Step {step} of 3</span>
//             <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full rounded-full transition-all" style={{ width: `${(step / 3) * 100}%`, background: "#2563eb" }} />
//             </div>
//           </div>
//         </div>

//         <div className="mb-6"><StepBar step={step} /></div>

//         {/* Content area — full width on Step 1, side panel on Steps 2 & 3 */}
//         <div className={`flex gap-5 items-start ${step === 1 ? "" : ""}`}>
//           <div className="flex-1 min-w-0">
//             {step === 1 && <Step1 drive={drive} setDrive={setDrive} />}
//             {step === 2 && <Step2 requirements={requirements} setRequirements={setRequirements} />}
//             {step === 3 && <Step3 messages={messages} setMessages={setMessages} drive={drive} req={requirements[0]} />}
//             {step === 4 && <Step4 drive={drive} requirements={requirements} />}
//           </div>
          
//         </div>

//         <div className="flex items-center justify-between mt-6 pt-5 border-t border-border">
//           <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground" onClick={onViewResponses}>
//             <Eye size={14} /> View Responses
//           </button>
//           <div className="flex items-center gap-3">
//             <button onClick={handleSaveDraft}
//               className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${savedDraft ? "border-green-300 text-green-700 bg-green-50" : "border-border text-muted-foreground hover:border-blue-300 hover:text-blue-600"}`}>
//               {savedDraft ? <Check size={14} strokeWidth={3} /> : <Save size={14} />}
//               {savedDraft ? "Saved!" : "Save Draft"}
//             </button>
//             <button
//               onClick={() => step < 4 ? setStep((step + 1) as Step) : onLaunch(drive, requirements)}
//               className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//               style={{ background: step === 4 ? "linear-gradient(135deg,#059669,#1d4ed8)" : "#2563eb" }}>
//               {step === 4 ? "Finish & Launch 🚀" : step === 3 ? "Continue to Drive Summary →" : step === 2 ? "Continue to Messages →" : "Continue to Requirements →"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // ─── Drive Success Screen ─────────────────────────────────────────────────────

// function DriveSuccessScreen({
//   drive,
//   requirements,
//   onViewDashboard,
//   onViewForm,
//   onCreateAnother,
// }: {
//   drive: DriveDetails;
//   requirements: Requirement[];
//   onViewDashboard: () => void;
//   onViewForm: () => void;
//   onCreateAnother: () => void;
// }) {
//   const [copied, setCopied] = useState(false);
//   const [showFormPreview, setShowFormPreview] = useState(false);

//   const driveSlug = (drive.driveName || drive.companyName || "campus-drive")
//     .toLowerCase().replace(/\s+/g, "-").slice(0, 32);
//   const driveLink = `https://tpo.app/campus/${driveSlug}-2026`;

//   const handleCopy = () => {
//     navigator.clipboard?.writeText(driveLink);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-full px-6 py-10">

//       {/* ── Full Form Preview Modal ── */}
//       {showFormPreview && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//           style={{ background: "rgba(15,10,40,0.55)" }}
//           onClick={() => setShowFormPreview(false)}
//         >
//           <div
//             className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
//             style={{ maxHeight: "92vh" }}
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="relative px-6 py-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a 0%,#2563eb 100%)" }}>
//               <div className="flex items-center justify-between mb-3">
//                 <div className="flex items-center gap-3">
//                   {drive.logo ? (
//                     <img src={drive.logo} className="w-12 h-12 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
//                   ) : (
//                     <div className="w-12 h-12 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-lg" style={{ background: "rgba(255,255,255,0.15)" }}>
//                       {(drive.companyName || "T").charAt(0)}
//                     </div>
//                   )}
//                   <div>
//                     <div className="text-white font-bold text-lg leading-tight">{drive.companyName || "Your Company"}</div>
//                     <div className="text-white/70 text-xs mt-0.5">{drive.driveName || "Campus Drive"}</div>
//                     <div className="flex items-center gap-2 mt-1.5">
//                       <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
//                       {drive.responseDeadline && <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline}</span>}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => { setShowFormPreview(false); onViewDashboard(); }}
//                     className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white border border-white/30 hover:bg-white/20 transition"
//                   >
//                     <Edit3 size={12} /> Edit Drive
//                   </button>
//                   <button onClick={() => setShowFormPreview(false)} className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
//                     <X size={14} className="text-white" />
//                   </button>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
//                 <span className="text-white/80 text-[11px] font-medium">Live drive form · TPOs see this when they open your link</span>
//               </div>
//             </div>

//             {/* Scrollable body */}
//             <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
//               {drive.companyDescription && (
//                 <div className="rounded-xl border border-border p-4 bg-gray-50">
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
//                   <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
//                 </div>
//               )}
//               {requirements.map((r, idx) => (
//                 <div key={r.id} className="rounded-xl border border-border overflow-hidden">
//                   <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
//                     <div className="flex items-center gap-2">
//                       <Briefcase size={14} style={{ color: "#2563eb" }} />
//                       <span className="text-sm font-bold" style={{ color: "#2563eb" }}>Role {idx + 1}: {r.roleTitle || "Untitled Role"}</span>
//                     </div>
//                     <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>{r.employmentType}</span>
//                   </div>
//                   <div className="p-5 space-y-4">
//                     <div className="grid grid-cols-3 gap-3">
//                       {[
//                         { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
//                         { label: "Openings", value: r.candidatesNeeded || "—" },
//                         { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
//                       ].map(({ label, value }) => (
//                         <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
//                           <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
//                           <div className="text-sm font-bold text-gray-900">{value}</div>
//                         </div>
//                       ))}
//                     </div>
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.eligibleBranches.map(b => (
//                           <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200" style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
//                         ))}
//                       </div>
//                     </div>
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
//                       <div className="grid grid-cols-3 gap-2">
//                         {[
//                           { label: "Min CGPA", value: r.minCGPA },
//                           { label: "Backlogs", value: r.backlogs },
//                           { label: "Year Gap", value: r.yearGapPolicy },
//                           { label: "Min 10th %", value: r.min10th },
//                           { label: "Min 12th %", value: r.min12th },
//                           { label: "Min Diploma %", value: r.minDiploma },
//                         ].map(({ label, value }) => (
//                           <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
//                             <span className="text-gray-500 font-semibold">{label}</span>
//                             <span className="font-bold text-gray-900">{value}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               <div className="rounded-xl border border-border overflow-hidden">
//                 <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
//                   <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
//                   <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields TPOs fill when responding to your drive</div>
//                 </div>
//                 <div className="p-5 space-y-3">
//                   {[
//                     { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
//                     { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
//                     { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
//                     { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
//                     { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
//                     { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
//                   ].map(({ label, placeholder, required }) => (
//                     <div key={label}>
//                       <label className="text-xs font-bold text-gray-600 block mb-1">{label} {required && <span className="text-red-500">*</span>}</label>
//                       <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">{placeholder}</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
//               <span className="text-xs text-gray-500 font-medium">Preview · TPOs see this when they open your link</span>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => { setShowFormPreview(false); onViewDashboard(); }}
//                   className="px-4 py-2 rounded-xl text-sm font-semibold border border-border text-gray-700 hover:bg-gray-50 transition flex items-center gap-1.5"
//                 >
//                   <Edit3 size={13} /> Edit Drive
//                 </button>
//                 <button onClick={() => setShowFormPreview(false)} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition" style={{ background: "#2563eb" }}>
//                   Close Preview
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ── Success Card ── */}
//       <div className="w-full max-w-2xl">
//         {/* Hero success banner */}
//         <div
//           className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl mb-5"
//           style={{ background: "linear-gradient(135deg,#0f766e 0%,#0369a1 50%,#1d4ed8 100%)" }}
//         >
//           <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-30" style={{ background: "#34d399" }} />
//           <div className="absolute -bottom-20 -left-12 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#60a5fa" }} />
//           <div className="relative">
//             {/* Badge */}
//             <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4" style={{ background: "rgba(255,255,255,0.18)" }}>
//               <Check size={12} /> DRIVE LAUNCHED SUCCESSFULLY
//             </div>
//             {/* Logo + title */}
//             <div className="flex items-center gap-4 mb-3">
//               {drive.logo ? (
//                 <img src={drive.logo} className="w-16 h-16 rounded-2xl border-4 border-white/30 object-contain bg-white p-1" alt="logo" />
//               ) : (
//                 <div className="w-16 h-16 rounded-2xl border-4 border-white/30 flex items-center justify-center text-2xl font-extrabold" style={{ background: "rgba(255,255,255,0.15)" }}>
//                   {(drive.companyName || "T").charAt(0)}
//                 </div>
//               )}
//               <div>
//                 <h2 className="text-3xl font-extrabold leading-tight">Your campus drive is live!</h2>
//                 <p className="text-white/75 text-sm mt-1">
//                   <strong>{drive.driveName || "Your drive"}</strong> for the <strong>{requirements[0]?.roleTitle || "role"}</strong> at <strong>{drive.companyName}</strong> has been published. Share the link with TPOs to start receiving college responses.
//                 </p>
//               </div>
//             </div>

//             {/* Link row */}
//             <div className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-white/20" style={{ background: "rgba(255,255,255,0.12)" }}>
//               <Link2 size={15} className="text-white/70 flex-shrink-0" />
//               <span className="flex-1 text-sm font-mono truncate text-white/90">{driveLink}</span>
//               <button
//                 onClick={handleCopy}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition"
//                 style={{ background: "white", color: "#0369a1" }}
//               >
//                 {copied ? <Check size={14} /> : <Copy size={14} />}
//                 {copied ? "Copied!" : "Copy Link"}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats row */}
//         <div className="grid grid-cols-3 gap-3 mb-5">
//           {[
//             { icon: <Briefcase size={18} style={{ color: "#2563eb" }} />, label: "ROLES POSTED", value: String(requirements.length), bg: "#eff6ff" },
//             { icon: <MapPin size={18} style={{ color: "#059669" }} />, label: "DRIVE MODE", value: drive.driveMode, bg: "#f0fdf4" },
//             { icon: <Clock size={18} style={{ color: "#d97706" }} />, label: "RESPONSE DEADLINE", value: drive.responseDeadline || "Open", bg: "#fffbeb" },
//           ].map(({ icon, label, value, bg }) => (
//             <div key={label} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>{icon}</div>
//               <div>
//                 <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</div>
//                 <div className="text-sm font-bold text-gray-900 mt-0.5">{value}</div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* CTA cards */}
//         <div className="grid grid-cols-2 gap-4 mb-5">
//           {/* View Live Form */}
//           <button
//             onClick={() => setShowFormPreview(true)}
//             className="flex flex-col items-start p-5 rounded-2xl border-2 border-blue-100 hover:border-blue-300 transition-all text-left shadow-sm"
//             style={{ background: "linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)" }}
//           >
//             <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: "#2563eb" }}>
//               <FileText size={20} className="text-white" />
//             </div>
//             <div className="text-base font-bold text-gray-900">View Live Form</div>
//             <div className="text-xs text-gray-500 mt-1 leading-relaxed">Track college responses, view TPO submissions and manage your drive pipeline.</div>
//             <div className="flex items-center gap-1 mt-3 text-sm font-semibold" style={{ color: "#2563eb" }}>
//               Open Responses <ChevronRight size={14} />
//             </div>
//           </button>

//           {/* View Dashboard */}
//           <button
//             onClick={onViewDashboard}
//             className="flex flex-col items-start p-5 rounded-2xl border-2 border-purple-100 hover:border-purple-300 transition-all text-left shadow-sm"
//             style={{ background: "linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)" }}
//           >
//             <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
//               <BarChart2 size={20} className="text-white" />
//             </div>
//             <div className="text-base font-bold" style={{ color: "#4f46e5" }}>View Dashboard</div>
//             <div className="text-xs mt-1 leading-relaxed" style={{ color: "#6d28d9" }}>Get an overview of all your active drives, applicants, offers and analytics.</div>
//             <div className="flex items-center gap-1 mt-3 text-sm font-semibold" style={{ color: "#7c3aed" }}>
//               Open Dashboard <ChevronRight size={14} />
//             </div>
//           </button>
//         </div>

//         {/* Create another */}
//         <div className="flex justify-center">
//           <button
//             onClick={onCreateAnother}
//             className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 shadow-sm transition"
//           >
//             <Plus size={16} /> Create Another Drive
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Placeholder Page ─────────────────────────────────────────────────────────

// function PlaceholderPage({ title }: { title: string }) {
//   return (
//     <div className="flex flex-col items-center justify-center h-full text-center py-24">
//       <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#dbeafe" }}>
//         <BarChart2 size={28} style={{ color: "#2563eb" }} />
//       </div>
//       <div className="text-lg font-semibold text-foreground mb-1">{title}</div>
//       <div className="text-sm text-muted-foreground">This page is coming soon.</div>
//     </div>
//   );
// }

// // ─── Main App ─────────────────────────────────────────────────────────────────

// export default function CampusDashboard() {
//   const [activePage, setActivePage] = useState<Page>("campus-drive");
//   const [launchedDrive, setLaunchedDrive] = useState<DriveDetails | null>(null);
//   const [launchedRequirements, setLaunchedRequirements] = useState<Requirement[]>([]);

//   const handleLaunch = (drive: DriveDetails, requirements: Requirement[]) => {
//     setLaunchedDrive(drive);
//     setLaunchedRequirements(requirements);
//     setActivePage("launch-success");
//   };

//   return (
//     <div className="flex h-screen overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
//       <Sidebar activePage={activePage} setActivePage={setActivePage} />
//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         <Header />
//         <main className="flex-1 overflow-y-auto relative"
//           style={{ background: "radial-gradient(1200px 600px at -10% -10%, #dbeafe 0%, transparent 60%), radial-gradient(900px 500px at 110% 10%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f5f6fb 0%,#eff6ff 100%)" }}>
//           {activePage === "dashboard" && <HeroStatsBanner />}
//           {activePage === "campus-drive" && (
//             <CampusDriveWizard
//               onViewResponses={() => setActivePage("drive-responses")}
//               onLaunch={handleLaunch}
//             />
//           )}
//           {activePage === "launch-success" && launchedDrive && (
//             <DriveSuccessScreen
//               drive={launchedDrive}
//               requirements={launchedRequirements}
//               onViewDashboard={() => setActivePage("drive-responses")}
//               onViewForm={() => {/* opens internally in DriveSuccessScreen */}}
//               onCreateAnother={() => { setLaunchedDrive(null); setActivePage("campus-drive"); }}
//             />
//           )}
//           {activePage === "drive-responses" && (
//             <DriveResponsesPage onCreateDrive={() => setActivePage("campus-drive")} />
//           )}
//           {activePage === "dashboard" && <PlaceholderPage title="Dashboard" />}
//           {activePage === "job-post" && <JobPostWizard />}
// {activePage === "job-responses" && <JobPostResponsesPage />}
// {activePage === "outbound" && <CampusOutboundLinksPage />}
//           {activePage === "hiring-requests" && <HiringRequestsPage />}
// {activePage === "profiles" && <ProfileSettingPage />}
//         </main>
//       </div>
//     </div>
//   );
// }

















// import { useState, useRef, useMemo } from "react";
// import HiringRequestsPage from "./HiringRequestsPage";
// import CampusOutboundLinksPage from "./CampusOutboundLinksPage";
// import ProfileSettingPage from "./ProfileSettingPage";
// import {
//   LayoutDashboard, Link2, FileText, Briefcase, MessageSquare,
//   Building2, Users, ChevronRight, Upload, Plus,
//   X, Check, Edit3, AlertCircle, Zap, LogOut,
//   Bell, HelpCircle, ArrowLeft, Eye, Save, Search,
//   Filter, Download, TrendingUp, Clock, CheckCircle2,
//   XCircle, Mail, Phone, MapPin, ExternalLink, BarChart2,
//   RefreshCw, ChevronDown, Star, Award, Target, Inbox, GraduationCap,
//   Copy,
// } from "lucide-react";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
// } from "recharts";
// import JobPostWizard from "./JobPostWizard";
// import JobPostResponsesPage from "./JobPostResponsesPage";

// // Mini sparkline trend data for KPI cards
// const KPI_SPARKLINES: Record<string, { v: number }[]> = {
//   total: [{ v: 2 }, { v: 4 }, { v: 3 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 10 }],
//   shortlisted: [{ v: 0 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }, { v: 2 }, { v: 3 }],
//   confirmed: [{ v: 0 }, { v: 0 }, { v: 1 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }],
//   pending: [{ v: 4 }, { v: 4 }, { v: 5 }, { v: 4 }, { v: 3 }, { v: 4 }, { v: 3 }],
// };
// // ─── Types ───────────────────────────────────────────────────────────────────

// type DriveMode = "On-campus" | "Virtual" | "Hybrid";
// type EmploymentType = "Full-time" | "Internship" | "Part-time";
// type Step = 1 | 2 | 3 | 4;
// type Page = "campus-drive" | "drive-responses" | "dashboard" | "job-post" | "job-responses" | "outbound" | "profiles" | "hiring-requests";

// interface DriveDetails {
//   companyName: string;
//   driveName: string;
//   companyDescription: string;
//   driveMode: DriveMode;
//   responseDeadline: string;
//   logo: string | null;
// }

// interface Requirement {
//   id: string;
//   roleTitle: string;
//   employmentType: EmploymentType;
//   ctcStipend: string;
//   candidatesNeeded: string;
//   yearOfPassing: string[];
//   eligibleBranches: string[];
//   degreeTypes: string[];
//   minCGPA: string;
//   backlogs: string;
//   yearGapPolicy: string;
//   min10th: string;
//   min12th: string;
//   minDiploma: string;
//   jobDescription: string;
//   jdFileName: string | null;
// }

// const defaultRequirement = (): Requirement => ({
//   id: Math.random().toString(36).slice(2),
//   roleTitle: "",
//   employmentType: "Full-time",
//   ctcStipend: "",
//   candidatesNeeded: "",
//   yearOfPassing: ["2026"],
//   eligibleBranches: ["CSE", "IT", "ECE"],
//   degreeTypes: ["B.Tech"],
//   minCGPA: "No bar",
//   backlogs: "Allowed",
//   yearGapPolicy: "Allowed",
//   min10th: "No bar",
//   min12th: "No bar",
//   minDiploma: "No bar",
//   jobDescription: "",
//   jdFileName: null,
// });

// const ALL_BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "EEE", "Civil", "Chemical", "Biotech"];
// const ALL_DEGREES = ["B.Tech", "M.Tech", "B.E", "MCA", "MBA", "BCA", "B.Sc"];
// const PASSING_YEARS = ["2024", "2025", "2026", "2027", "2028"];

// // ─── Mock Data for Drive Link Responses ──────────────────────────────────────

// const MOCK_DRIVES = [
//   { id: "d1", name: "Software Engineer Drive – 2026", role: "Software Engineer", date: "25 Jun 2026", mode: "On-campus" },
//   { id: "d2", name: "Data Analyst Hiring – 2026", role: "Data Analyst", date: "10 Jul 2026", mode: "Virtual" },
//   { id: "d3", name: "Product Manager Campus Drive", role: "Product Manager", date: "5 Aug 2026", mode: "Hybrid" },
// ];

// type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";
// type DriveStage = "All Statuses" | "New" | "Email Sent" | "TPO Confirmed" | "Drive Date Locked" | "Drive Completed" | "Offers Made";

// const DRIVE_STAGES: DriveStage[] = ["All Statuses", "New", "Email Sent", "TPO Confirmed", "Drive Date Locked", "Drive Completed", "Offers Made"];

// const DRIVE_STAGE_CONFIG: Record<Exclude<DriveStage, "All Statuses">, { color: string; bg: string }> = {
//   "New":              { color: "#6b7280", bg: "#f3f4f6" },
//   "Email Sent":       { color: "#0369a1", bg: "#e0f2fe" },
//   "TPO Confirmed":    { color: "#2563eb", bg: "#dbeafe" },
//   "Drive Date Locked":{ color: "#d97706", bg: "#fef3c7" },
//   "Drive Completed":  { color: "#16a34a", bg: "#dcfce7" },
//   "Offers Made":      { color: "#1d4ed8", bg: "#dbeafe" },
// };

// interface CollegeResponse {
//   id: string;
//   college: string;
//   location: string;
//   tpoName: string;
//   tpoEmail: string;
//   tpoPhone: string;
//   studentsCount: number;
//   eligibleCount: number;
//   respondedOn: string;
//   status: ResponseStatus;
//   driveStage: Exclude<DriveStage, "All Statuses">;
//   rating: number;
//   naac: string;
//   website: string;
//   established: string;
//   totalFaculty: number;
//   avgPackage: string;
// }

// const MOCK_RESPONSES: CollegeResponse[] = [
//   { id: "r1", college: "IIT Bombay", location: "Mumbai, MH", tpoName: "Dr. Ramesh Iyer", tpoEmail: "tpo@iitb.ac.in", tpoPhone: "+91 98765 43210", studentsCount: 340, eligibleCount: 210, respondedOn: "12 Jun 2026", status: "Confirmed", driveStage: "Drive Date Locked", rating: 5, naac: "A++", website: "www.iitb.ac.in", established: "1958", totalFaculty: 620, avgPackage: "₹18 LPA" },
//   { id: "r2", college: "NIT Trichy", location: "Trichy, TN", tpoName: "Prof. Sunita Rao", tpoEmail: "placements@nitt.edu", tpoPhone: "+91 87654 32109", studentsCount: 280, eligibleCount: 185, respondedOn: "13 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.nitt.edu", established: "1964", totalFaculty: 380, avgPackage: "₹12 LPA" },
//   { id: "r3", college: "BITS Pilani", location: "Pilani, RJ", tpoName: "Mr. Anil Kumar", tpoEmail: "tpo@bits.ac.in", tpoPhone: "+91 76543 21098", studentsCount: 310, eligibleCount: 240, respondedOn: "14 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.bits-pilani.ac.in", established: "1964", totalFaculty: 450, avgPackage: "₹14 LPA" },
//   { id: "r4", college: "VIT Vellore", location: "Vellore, TN", tpoName: "Dr. Meera Nair", tpoEmail: "placements@vit.ac.in", tpoPhone: "+91 65432 10987", studentsCount: 520, eligibleCount: 380, respondedOn: "14 Jun 2026", status: "Confirmed", driveStage: "Offers Made", rating: 4, naac: "A+", website: "www.vit.ac.in", established: "1984", totalFaculty: 790, avgPackage: "₹9 LPA" },
//   { id: "r5", college: "SRM Institute", location: "Chennai, TN", tpoName: "Ms. Priya Das", tpoEmail: "tpo@srmist.edu.in", tpoPhone: "+91 54321 09876", studentsCount: 460, eligibleCount: 290, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A+", website: "www.srmist.edu.in", established: "1985", totalFaculty: 600, avgPackage: "₹8 LPA" },
//   { id: "r6", college: "Manipal Institute", location: "Manipal, KA", tpoName: "Mr. Suresh Bhat", tpoEmail: "placement@manipal.edu", tpoPhone: "+91 43210 98765", studentsCount: 390, eligibleCount: 245, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A", website: "www.manipal.edu", established: "1953", totalFaculty: 540, avgPackage: "₹7.5 LPA" },
//   { id: "r7", college: "PSG Tech", location: "Coimbatore, TN", tpoName: "Dr. Kavitha S", tpoEmail: "tpo@psgtech.edu", tpoPhone: "+91 32109 87654", studentsCount: 220, eligibleCount: 160, respondedOn: "16 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 3, naac: "A", website: "www.psgtech.edu", established: "1951", totalFaculty: 290, avgPackage: "₹6 LPA" },
//   { id: "r8", college: "Amrita University", location: "Coimbatore, TN", tpoName: "Prof. Deepak Nair", tpoEmail: "placements@amrita.edu", tpoPhone: "+91 21098 76543", studentsCount: 175, eligibleCount: 110, respondedOn: "16 Jun 2026", status: "Rejected", driveStage: "New", rating: 3, naac: "A+", website: "www.amrita.edu", established: "1994", totalFaculty: 310, avgPackage: "₹5.5 LPA" },
//   { id: "r9", college: "Thapar Institute", location: "Patiala, PB", tpoName: "Ms. Ritu Sharma", tpoEmail: "tpo@thapar.edu", tpoPhone: "+91 10987 65432", studentsCount: 198, eligibleCount: 145, respondedOn: "17 Jun 2026", status: "Withdrawn", driveStage: "New", rating: 4, naac: "A", website: "www.thapar.edu", established: "1956", totalFaculty: 350, avgPackage: "₹8 LPA" },
//   { id: "r10", college: "Jadavpur University", location: "Kolkata, WB", tpoName: "Dr. Souvik Sen", tpoEmail: "placement@jadavpur.edu", tpoPhone: "+91 98765 12345", studentsCount: 265, eligibleCount: 190, respondedOn: "17 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 5, naac: "A+", website: "www.jadavpur.edu", established: "1955", totalFaculty: 410, avgPackage: "₹9.5 LPA" },
// ];

// const CHART_DATA = [
//   { day: "Jun 10", responses: 2 },
//   { day: "Jun 11", responses: 5 },
//   { day: "Jun 12", responses: 8 },
//   { day: "Jun 13", responses: 12 },
//   { day: "Jun 14", responses: 18 },
//   { day: "Jun 15", responses: 22 },
//   { day: "Jun 16", responses: 28 },
//   { day: "Jun 17", responses: 31 },
// ];

// const BRANCH_DATA = [
//   { name: "CSE", value: 38 },
//   { name: "IT", value: 22 },
//   { name: "ECE", value: 18 },
//   { name: "Mechanical", value: 12 },
//   { name: "Others", value: 10 },
// ];
// const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

// const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
//   Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
//   Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} /> },
//   Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} /> },
//   Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} /> },
//   Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} /> },
// };

// // ─── Mock Created Campus Drive Links ─────────────────────────────────────────

// const MOCK_CREATED_LINKS = [
//   {
//     id: 1,
//     company: "TechCorp Solutions",
//     role: "Software Engineer",
//     status: "Active",
//     createdOn: "Created (5) : Jun 12, 2026",
//     responses: 12,
//     url: "https://tpo.app/campus/techcorp-swe-2026",
//     avatar: "T",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 2,
//     company: "Infosys Limited",
//     role: "System Analyst",
//     status: "Active",
//     createdOn: "Created (5) : May 14, 2026",
//     responses: 45,
//     url: "https://tpo.app/campus/infosys-sa-2026",
//     avatar: "I",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 3,
//     company: "Wipro Technologies",
//     role: "Data Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Apr 20, 2026",
//     responses: 31,
//     url: "https://tpo.app/campus/wipro-da-2026",
//     avatar: "W",
//     avatarBg: "from-blue-500 to-blue-700",
//   },
//   {
//     id: 4,
//     company: "Accenture India",
//     role: "Business Analyst",
//     status: "Active",
//     createdOn: "Created (5) : Mar 28, 2026",
//     responses: 78,
//     url: "https://tpo.app/campus/accenture-ba-2026",
//     avatar: "A",
//     avatarBg: "from-cyan-500 to-cyan-700",
//   },
//   {
//     id: 5,
//     company: "Tata Consultancy Services",
//     role: "Frontend Developer",
//     status: "Active",
//     createdOn: "Created (5) : Feb 01, 2026",
//     responses: 95,
//     url: "https://tpo.app/campus/tcs-fe-2026",
//     avatar: "T",
//     avatarBg: "from-teal-500 to-teal-700",
//   },
// ];

// // ─── My Created Links Modal ───────────────────────────────────────────────────

// function MyCreatedLinksModal({ onClose }: { onClose: () => void }) {
//   const [activeTab, setActiveTab] = useState(0);
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden"
//         style={{ maxHeight: "85vh" }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="px-6 pt-6 pb-4 flex items-start justify-between">
//           <div>
//             <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
//             <p className="text-sm text-gray-500 mt-0.5">
//               View and share your previously generated campus drive links.
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition ml-4 flex-shrink-0"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="px-6 flex gap-4 border-b border-gray-100">
//           {["All", "Active", "Expired"].map((tab, i) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(i)}
//               className={`pb-3 text-sm font-semibold border-b-2 transition ${
//                 activeTab === i
//                   ? "border-blue-600 text-blue-700"
//                   : "border-transparent text-gray-400 hover:text-gray-600"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* List */}
//         <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 190px)" }}>
//           {MOCK_CREATED_LINKS.map((link) => (
//             <div
//               key={link.id}
//               className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
//             >
//               {/* Top row */}
//               <div className="flex items-center gap-3 mb-1">
//                 <div
//                   className={`w-9 h-9 rounded-xl bg-gradient-to-br ${link.avatarBg} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
//                 >
//                   {link.avatar}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <span className="font-bold text-gray-900 text-sm">{link.company}</span>
//                     <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
//                     <span className="text-xs text-green-600 font-medium">{link.status}</span>
//                   </div>
//                   <div className="text-xs text-gray-500 mt-0.5">
//                     {link.role} · {link.createdOn}
//                   </div>
//                 </div>
//                 {/* Actions */}
//                 <div className="flex gap-2 flex-shrink-0">
//                   <button
//                     onClick={() => navigator.clipboard?.writeText(link.url)}
//                     className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold inline-flex items-center gap-1.5 transition"
//                   >
//                     <Copy size={12} /> Copy Link
//                   </button>
//                   <button
//                     className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
//                     style={{ background: "linear-gradient(135deg,#2563eb,#9333ea)" }}
//                   >
//                     <ExternalLink size={12} /> Manage Link
//                   </button>
//                 </div>
//               </div>
//               {/* URL */}
//               <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{link.url}</div>
//               {/* Responses */}
//               <div className="ml-12 mt-0.5 text-[11px] text-gray-500">
//                 <span className="font-semibold text-blue-600">{link.responses}</span> responses
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
//           <span className="text-xs text-gray-400">
//             Showing {MOCK_CREATED_LINKS.length} of {MOCK_CREATED_LINKS.length} links
//           </span>
//           <button
//             onClick={onClose}
//             className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── College Detail Modal ─────────────────────────────────────────────────────

// function CollegeDetailModal({ row, onClose }: { row: CollegeResponse; onClose: () => void }) {
//   const s = STATUS_CONFIG[row.status];
//   const stageConf = DRIVE_STAGE_CONFIG[row.driveStage];
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}>
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
//         {/* Header banner */}
//         <div className="relative px-6 pt-5 pb-6" style={{ background: `linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)` }}>
//           <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
//             <X size={14} className="text-white" />
//           </button>
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-xl border-4 border-white shadow-lg flex items-center justify-center overflow-hidden bg-white shrink-0 relative">
//               <img
//                 src={`https://www.google.com/s2/favicons?domain=${row.website.replace(/^www\./, "")}&sz=128`}
//                 alt={`${row.college} logo`}
//                 className="w-full h-full object-contain p-1 bg-white"
//                 onError={(e) => {
//                   const t = e.currentTarget;
//                   t.style.display = "none";
//                   (t.nextElementSibling as HTMLElement)!.style.display = "flex";
//                 }}
//               />
//               <span className="absolute inset-0 hidden items-center justify-center text-white font-bold" style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 45%)` }}>
//                 <GraduationCap size={28} />
//               </span>
//             </div>
//             <div className="min-w-0">
//               <div className="text-white font-bold text-2xl leading-tight truncate drop-shadow">{row.college}</div>
//               <div className="flex items-center gap-1.5 text-white/85 text-xs mt-1.5">
//                 <MapPin size={11} /> {row.location}
//                 <span className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium ml-1">NAAC {row.naac}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="pt-12 px-6 pb-6">
//           <div className="flex items-center gap-2 mb-5">
//             <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: s.bg, color: s.color }}>
//               {s.icon} {row.status}
//             </span>
//             <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: stageConf.bg, color: stageConf.color }}>
//               {row.driveStage}
//             </span>
//             <div className="ml-auto flex gap-0.5">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-3 mb-5">
//             {[
//               { label: "Established", value: row.established },
//               { label: "Total Faculty", value: row.totalFaculty },
//               { label: "Avg Package", value: row.avgPackage },
//               { label: "Total Students", value: row.studentsCount },
//               { label: "Eligible Students", value: row.eligibleCount },
//               { label: "Eligible %", value: `${Math.round((row.eligibleCount / row.studentsCount) * 100)}%` },
//             ].map(({ label, value }) => (
//               <div key={label} className="bg-gray-50 rounded-xl p-3 border border-border">
//                 <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">{label}</div>
//                 <div className="text-sm font-bold text-foreground">{value}</div>
//               </div>
//             ))}
//           </div>

//           <div className="rounded-xl border-2 overflow-hidden mb-5" style={{ borderColor: "#0d9488" }}>
//             <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#0d9488" }}>
//               <Users size={13} className="text-white" />
//               <span className="text-white text-xs font-semibold tracking-wide uppercase">TPO Contact Details</span>
//             </div>
//             <div className="grid grid-cols-3 gap-0 bg-teal-50">
//               {[
//                 { icon: <Users size={13} />, label: "Name", value: row.tpoName },
//                 { icon: <Mail size={13} />, label: "Email", value: row.tpoEmail },
//                 { icon: <Phone size={13} />, label: "Phone", value: row.tpoPhone },
//               ].map(({ icon, label, value }) => (
//                 <div key={label} className="px-4 py-3 border-r border-teal-200 last:border-r-0">
//                   <div className="flex items-center gap-1.5 text-teal-700 text-[10px] font-semibold uppercase mb-1">
//                     <span style={{ color: "#0d9488" }}>{icon}</span>{label}
//                   </div>
//                   <div className="text-xs font-semibold text-teal-900">{value}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center justify-between">
//             <a href={`https://${row.website}`} target="_blank" rel="noreferrer"
//               className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium">
//               <ExternalLink size={13} /> {row.website}
//             </a>
//             <div className="flex gap-2">
//               <a href={`mailto:${row.tpoEmail}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-teal-300 text-teal-700 bg-teal-50 text-xs font-semibold hover:bg-teal-100 transition-all">
//                 <Mail size={13} /> Send Email
//               </a>
//               <a href={`tel:${row.tpoPhone}`}
//                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}>
//                 <Phone size={13} /> Call TPO
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Drive Link Responses Page ────────────────────────────────────────────────

// function DriveResponsesPage({ onCreateDrive }: { onCreateDrive: () => void }) {
//   const [selectedDrive, setSelectedDrive] = useState(MOCK_DRIVES[0]);
//   const [activeTab, setActiveTab] = useState<"All" | ResponseStatus>("All");
//   const [driveStageFilter, setDriveStageFilter] = useState<DriveStage>("All Statuses");
//   const [stageDropdownOpen, setStageDropdownOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [driveDropdown, setDriveDropdown] = useState(false);
//   const [expandedRow, setExpandedRow] = useState<string | null>(null);
//   const [detailRow, setDetailRow] = useState<CollegeResponse | null>(null);
//   const [contactRow, setContactRow] = useState<{ row: CollegeResponse; type: "email" | "phone" } | null>(null);

//   const filtered = useMemo(() => {
//     return MOCK_RESPONSES.filter((r) => {
//       const matchTab = activeTab === "All" || r.status === activeTab;
//       const matchStage = driveStageFilter === "All Statuses" || r.driveStage === driveStageFilter;
//       const matchSearch = r.college.toLowerCase().includes(search.toLowerCase()) ||
//         r.tpoName.toLowerCase().includes(search.toLowerCase());
//       return matchTab && matchStage && matchSearch;
//     });
//   }, [activeTab, driveStageFilter, search]);

//   const counts = useMemo(() => ({
//     total: MOCK_RESPONSES.length,
//     confirmed: MOCK_RESPONSES.filter(r => r.status === "Confirmed").length,
//     shortlisted: MOCK_RESPONSES.filter(r => r.status === "Shortlisted").length,
//     pending: MOCK_RESPONSES.filter(r => r.status === "Pending").length,
//     rejected: MOCK_RESPONSES.filter(r => r.status === "Rejected").length,
//   }), []);

//   const tabs: Array<"All" | ResponseStatus> = ["All", "Shortlisted", "Confirmed", "Pending", "Rejected", "Withdrawn"];

//   return (
//     <div className="px-6 py-5 space-y-5">
//       {detailRow && <CollegeDetailModal row={detailRow} onClose={() => setDetailRow(null)} />}

//       {contactRow && (
//         <div className="fixed bottom-6 right-6 z-40 bg-white rounded-2xl shadow-2xl border-2 w-72 overflow-hidden"
//           style={{ borderColor: "#0d9488" }}>
//           <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "#0d9488" }}>
//             <div className="flex items-center gap-2 text-white text-xs font-semibold">
//               {contactRow.type === "email" ? <Mail size={13} /> : <Phone size={13} />}
//               {contactRow.type === "email" ? "Email TPO" : "Call TPO"}
//             </div>
//             <button onClick={() => setContactRow(null)}><X size={13} className="text-white/80 hover:text-white" /></button>
//           </div>
//           <div className="p-4 bg-teal-50">
//             <div className="text-xs font-bold text-teal-900 mb-0.5">{contactRow.row.tpoName}</div>
//             <div className="text-xs text-teal-700 mb-1">{contactRow.row.college}</div>
//             <div className="flex items-center gap-2 mt-3">
//               <div className="flex-1 px-3 py-2 rounded-lg bg-white border border-teal-200 text-xs font-semibold text-teal-800">
//                 {contactRow.type === "email" ? contactRow.row.tpoEmail : contactRow.row.tpoPhone}
//               </div>
//               <a href={contactRow.type === "email" ? `mailto:${contactRow.row.tpoEmail}` : `tel:${contactRow.row.tpoPhone}`}
//                 className="px-3 py-2 rounded-lg text-white text-xs font-semibold flex items-center gap-1"
//                 style={{ background: "#0d9488" }}>
//                 {contactRow.type === "email" ? <Mail size={12} /> : <Phone size={12} />}
//                 {contactRow.type === "email" ? "Open" : "Dial"}
//               </a>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="flex items-start justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Drive Link Responses</h1>
//           <p className="text-sm text-muted-foreground mt-0.5">Track and manage college responses to your campus drives</p>
//         </div>
//         <button
//           onClick={onCreateDrive}
//           className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//           style={{ background: "#2563eb" }}
//         >
//           <Plus size={15} /> New Drive
//         </button>
//       </div>

//       <div className="relative">
//         <button
//           onClick={() => setDriveDropdown(!driveDropdown)}
//           className="flex items-center gap-3 bg-white rounded-xl border border-border px-4 py-3 shadow-sm hover:border-blue-300 transition-all"
//         >
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Target size={15} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-left">
//             <div className="text-sm font-semibold text-foreground">{selectedDrive.name}</div>
//             <div className="text-[11px] text-muted-foreground">{selectedDrive.role} · {selectedDrive.mode} · Deadline {selectedDrive.date}</div>
//           </div>
//           <ChevronDown size={15} className={`ml-8 text-muted-foreground transition-transform ${driveDropdown ? "rotate-180" : ""}`} />
//         </button>
//         {driveDropdown && (
//           <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-border shadow-lg z-20 w-96">
//             {MOCK_DRIVES.map((d) => (
//               <button
//                 key={d.id}
//                 onClick={() => { setSelectedDrive(d); setDriveDropdown(false); }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all first:rounded-t-xl last:rounded-b-xl ${selectedDrive.id === d.id ? "bg-blue-50" : ""}`}
//               >
//                 <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//                   <Target size={13} style={{ color: "#2563eb" }} />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-sm font-medium text-foreground">{d.name}</div>
//                   <div className="text-[11px] text-muted-foreground">{d.role} · {d.mode}</div>
//                 </div>
//                 {selectedDrive.id === d.id && <Check size={14} className="ml-auto" style={{ color: "#2563eb" }} />}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>
// <div className="grid grid-cols-4 gap-4">
//         {[
//           { label: "Total Responses", value: counts.total, icon: Inbox, color: "#2563eb", bg: "#dbeafe", delta: "+8 today", spark: KPI_SPARKLINES.total },
//           { label: "Shortlisted", value: counts.shortlisted, icon: Star, color: "#1d4ed8", bg: "#dbeafe", delta: "3 this week", spark: KPI_SPARKLINES.shortlisted },
//           { label: "Confirmed", value: counts.confirmed, icon: CheckCircle2, color: "#16a34a", bg: "#dcfce7", delta: "Ready to drive", spark: KPI_SPARKLINES.confirmed },
//           { label: "Pending Review", value: counts.pending, icon: Clock, color: "#d97706", bg: "#fef3c7", delta: "Needs action", spark: KPI_SPARKLINES.pending },
//         ].map((stat) => (
//           <div key={stat.label} className="bg-white rounded-xl p-5 border border-border shadow-sm">
//             <div className="flex items-start justify-between mb-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
//                 <stat.icon size={18} style={{ color: stat.color }} />
//               </div>
//               <div className="w-20 h-8">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={stat.spark}>
//                     <Line type="monotone" dataKey="v" stroke={stat.color} strokeWidth={2} dot={false} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//             <div className="text-3xl font-bold text-foreground mb-0.5">{stat.value}</div>
//             <div className="flex items-center justify-between">
//               <div className="text-xs text-muted-foreground">{stat.label}</div>
//               <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: stat.bg, color: stat.color }}>
//                 {stat.delta}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-[1fr_280px] gap-4">
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <div className="text-sm font-semibold text-foreground">Response Activity</div>
//               <div className="text-xs text-muted-foreground">Colleges responding over time</div>
//             </div>
//             <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
//               <TrendingUp size={12} /> +31% this week
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={160}>
//             <BarChart data={CHART_DATA} barSize={24}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
//               <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
//               <Tooltip contentStyle={{ border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }} cursor={{ fill: "#eff6ff" }} />
//               <Bar dataKey="responses" fill="#2563eb" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
//           <div className="text-sm font-semibold text-foreground mb-1">Branch Distribution</div>
//           <div className="text-xs text-muted-foreground mb-3">Eligible students by branch</div>
//           <ResponsiveContainer width="100%" height={120}>
//             <PieChart>
//               <Pie data={BRANCH_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
//                 {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
//               </Pie>
//               <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
//             </PieChart>
//           </ResponsiveContainer>
//           <div className="space-y-1 mt-1">
//             {BRANCH_DATA.map((b, i) => (
//               <div key={b.name} className="flex items-center justify-between text-[10px]">
//                 <div className="flex items-center gap-1.5">
//                   <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
//                   <span className="text-muted-foreground">{b.name}</span>
//                 </div>
//                 <span className="font-semibold text-foreground">{b.value}%</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
//         <div className="px-5 pt-5 pb-3 border-b border-border">
//           <div className="flex items-center justify-between mb-3">
//             <div className="text-sm font-semibold text-foreground">College Responses</div>
//             <div className="flex items-center gap-2">
//               <div className="relative">
//                 <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search colleges..."
//                   className="pl-8 pr-3 py-1.5 rounded-lg border border-border text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-44"
//                 />
//               </div>
//               <div className="relative">
//                 <button
//                   onClick={() => setStageDropdownOpen(!stageDropdownOpen)}
//                   className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
//                   style={driveStageFilter !== "All Statuses"
//                     ? { borderColor: "#2563eb", background: "#dbeafe", color: "#2563eb" }
//                     : { borderColor: "#e5e7eb", color: "#6b7280" }}
//                 >
//                   {driveStageFilter} <ChevronDown size={11} className={stageDropdownOpen ? "rotate-180" : ""} />
//                 </button>
//                 {stageDropdownOpen && (
//                   <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-border shadow-xl z-30 w-48 py-1 overflow-hidden">
//                     {DRIVE_STAGES.map((stage) => (
//                       <button key={stage} onClick={() => { setDriveStageFilter(stage); setStageDropdownOpen(false); }}
//                         className={`w-full flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 transition-all ${driveStageFilter === stage ? "font-semibold" : ""}`}>
//                         <span>{stage}</span>
//                         {stage !== "All Statuses" && (
//                           <span className="w-2 h-2 rounded-full" style={{ background: DRIVE_STAGE_CONFIG[stage].color }} />
//                         )}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//               <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-blue-300 hover:text-blue-600 transition-all">
//                 <Download size={12} /> Export All
//               </button>
//             </div>
//           </div>
//           <div className="flex gap-1">
//             {tabs.map((tab) => {
//               const count = tab === "All" ? counts.total : MOCK_RESPONSES.filter(r => r.status === tab).length;
//               return (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${activeTab === tab ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                   style={activeTab === tab ? { background: "#2563eb" } : {}}
//                 >
//                   {tab}
//                   <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === tab ? "bg-white/20 text-white" : "bg-gray-100 text-muted-foreground"}`}>{count}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {filtered.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-16">
//             <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
//               <Inbox size={24} style={{ color: "#2563eb" }} />
//             </div>
//             <div className="text-sm font-semibold text-foreground mb-1">No colleges in this category</div>
//             <div className="text-xs text-muted-foreground">Try adjusting your filters or search query</div>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-xs">
//               <thead>
//                 <tr className="border-b border-border bg-gray-50/60">
//                   {["College", "TPO Contact", "Students", "Eligible", "Responded On", "Status", "Actions"].map((h) => (
//                     <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filtered.map((row) => {
//                   const s = STATUS_CONFIG[row.status];
//                   const expanded = expandedRow === row.id;
//                   return (
//                     <>
//                       <tr
//                         key={row.id}
//                         onClick={() => setExpandedRow(expanded ? null : row.id)}
//                         className="border-b border-border hover:bg-blue-50/30 cursor-pointer transition-all"
//                       >
//                         <td className="px-5 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
//                               style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 55%)` }}>
//                               {row.college.slice(0, 2).toUpperCase()}
//                             </div>
//                             <div>
//                               <div className="font-semibold text-foreground text-xs">{row.college}</div>
//                               <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
//                                 <MapPin size={9} /> {row.location}
//                                 <span className="ml-1 px-1 py-0.5 rounded bg-gray-100 font-medium">NAAC {row.naac}</span>
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-medium text-foreground">{row.tpoName}</div>
//                           <div className="text-[10px] text-muted-foreground mt-0.5">{row.tpoEmail}</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.studentsCount}</div>
//                           <div className="text-[10px] text-muted-foreground">total</div>
//                         </td>
//                         <td className="px-5 py-3.5">
//                           <div className="font-semibold text-foreground">{row.eligibleCount}</div>
//                           <div className="w-20 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
//                             <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#2563eb" }} />
//                           </div>
//                         </td>
//                         <td className="px-5 py-3.5 text-muted-foreground">{row.respondedOn}</td>
//                         <td className="px-5 py-3.5">
//                           <span className="flex items-center gap-1 w-fit px-2 py-1 rounded-full text-[11px] font-medium"
//                             style={{ background: s.bg, color: s.color }}>
//                             {s.icon} {row.status}
//                           </span>
//                         </td>
//                         <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
//                           <div className="flex items-center gap-1">
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "email" ? null : { row, type: "email" })}
//                               className="p-1.5 rounded-lg transition-all" title="Email TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "email" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Mail size={13} />
//                             </button>
//                             <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "phone" ? null : { row, type: "phone" })}
//                               className="p-1.5 rounded-lg transition-all" title="Call TPO"
//                               style={{ background: contactRow?.row.id === row.id && contactRow.type === "phone" ? "#ccfbf1" : "", color: "#0d9488" }}>
//                               <Phone size={13} />
//                             </button>
//                             <button onClick={() => setDetailRow(row)}
//                               className="p-1.5 rounded-lg hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-all" title="View College Profile">
//                               <ExternalLink size={13} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                       {expanded && (
//                         <tr key={`${row.id}-exp`}>
//                           <td colSpan={7} className="px-0 py-0">
//                             <div className="border-b-2 border-teal-200" style={{ background: "linear-gradient(to right, #f0fdfa, #e6fffa)" }}>
//                               <div className="flex items-center gap-2 px-5 py-2 border-b border-teal-100" style={{ background: "#0d9488" }}>
//                                 <Users size={11} className="text-white" />
//                                 <span className="text-white text-[10px] font-bold uppercase tracking-widest">Additional Details — {row.college}</span>
//                               </div>
//                               <div className="px-5 py-4 grid grid-cols-5 gap-4 items-center">
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>TPO Phone</div>
//                                   <div className="text-xs font-semibold flex items-center gap-1.5 text-teal-900">
//                                     <Phone size={11} style={{ color: "#0d9488" }} /> {row.tpoPhone}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Eligible %</div>
//                                   <div className="text-xs font-semibold text-teal-900">{Math.round((row.eligibleCount / row.studentsCount) * 100)}% of total</div>
//                                   <div className="w-24 h-1.5 rounded-full mt-1.5 overflow-hidden bg-teal-100">
//                                     <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#0d9488" }} />
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Drive Stage</div>
//                                   <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
//                                     style={{ background: DRIVE_STAGE_CONFIG[row.driveStage].bg, color: DRIVE_STAGE_CONFIG[row.driveStage].color }}>
//                                     {row.driveStage}
//                                   </span>
//                                 </div>
//                                 <div>
//                                   <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>College Rating</div>
//                                   <div className="flex gap-0.5">
//                                     {Array.from({ length: 5 }).map((_, i) => (
//                                       <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
//                                     ))}
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center gap-2">
//                                   {row.status === "Pending" && (
//                                     <>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#2563eb" }}>Shortlist</button>
//                                       <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50">Reject</button>
//                                     </>
//                                   )}
//                                   {row.status === "Shortlisted" && (
//                                     <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#16a34a" }}>Confirm</button>
//                                   )}
//                                   <button onClick={() => setDetailRow(row)}
//                                     className="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all"
//                                     style={{ borderColor: "#0d9488", color: "#0d9488" }}>
//                                     <ExternalLink size={11} /> Full Profile
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </td>
//                         </tr>
//                       )}
//                     </>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         )}

//         <div className="px-5 py-3 border-t border-border flex items-center justify-between">
//           <span className="text-xs text-muted-foreground">Showing {filtered.length} of {MOCK_RESPONSES.length} colleges</span>
//           <div className="flex items-center gap-1">
//             {[1, 2, 3].map(p => (
//               <button key={p} className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${p === 1 ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
//                 style={p === 1 ? { background: "#2563eb" } : {}}>{p}</button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Sidebar ─────────────────────────────────────────────────────────────────

// function Sidebar({ activePage, setActivePage }: { activePage: Page; setActivePage: (v: Page) => void }) {
//   const nav = [
//     { section: "OVERVIEW", items: [{ id: "dashboard" as Page, icon: LayoutDashboard, label: "Dashboard" }] },
//     {
//       section: "TALENT SEARCH",
//       items: [
//         { id: "campus-drive" as Page, icon: Link2, label: "Campus Drive Link" },
//         { id: "drive-responses" as Page, icon: FileText, label: "Drive Link Responses" },
//         { id: "job-post" as Page, icon: Briefcase, label: "Job Post Link" },
//         { id: "job-responses" as Page, icon: MessageSquare, label: "Job Post Responses" },
//       ],
//     },
//     {
//       section: "COLLEGE CONNECT",
//       items: [
//         { id: "outbound" as Page, icon: Building2, label: "College Outbound Links" },
//         { id: "profiles" as Page, icon: Users, label: "College Profiles" },
//         { id: "hiring-requests" as Page, icon: MessageSquare, label: "Hiring Requests" },
//       ],
//     },
//   ];

//   return (
//     <aside className="w-60 flex-shrink-0 flex flex-col h-full relative overflow-hidden"
//       style={{ background: "linear-gradient(180deg, #1e3a8a 0%, #1e3a8a 40%, #1e40af 100%)" }}>
//       <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
//         style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }} />
//       <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full opacity-30 blur-3xl"
//         style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 70%)" }} />
//       <div className="relative px-5 py-4 border-b border-white/10">
//         <div className="flex items-center gap-2.5">
//           <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 ring-1 ring-white/20"
//             style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}>
//             <Zap size={18} className="text-white drop-shadow" />
//           </div>
//           <div>
//             <div className="text-white font-bold text-sm leading-tight tracking-tight">TPObridge</div>
//             <div className="text-white/50 text-[10px]">Campus Placements Platform</div>
//           </div>
//         </div>
//       </div>
//       <nav className="relative flex-1 overflow-y-auto py-3 px-2">
//         {nav.map((group) => (
//           <div key={group.section} className="mb-4">
//             <div className="px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40 uppercase mb-1">{group.section}</div>
//             {group.items.map((item) => {
//               const active = activePage === item.id;
//               return (
//                 <button key={item.id} onClick={() => setActivePage(item.id)}
//                   className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all mb-0.5 relative ${active ? "text-white font-medium shadow-lg shadow-blue-900/40" : "text-white/55 hover:text-white hover:bg-white/5 hover:translate-x-0.5"}`}
//                   style={active ? { background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)" } : {}}>
//                   {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-white/80" />}
//                   <item.icon size={15} className={active ? "" : "group-hover:scale-110 transition-transform"} />
//                   <span>{item.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         ))}
//       </nav>
//       <div className="relative mx-3 mb-3 rounded-xl p-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.25), rgba(236,72,153,0.15))" }}>
//         <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/90 tracking-wider mb-1">
//           <Star size={11} className="text-yellow-300" /> PRO TIP
//         </div>
//         <div className="text-[11px] text-white/70 leading-snug">Launch a drive in &lt;2 min. Use templates from the Messages step.</div>
//       </div>
//       <div className="relative px-2 pb-4 border-t border-white/10 pt-3">
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all mb-1">
//           <HelpCircle size={14} /> Need Help? Guides &amp; FAQs
//         </button>
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all">
//           <LogOut size={14} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }

// // ─── Top Header ──────────────────────────────────────────────────────────────

// function Header() {
//   return (
//     <header className="h-14 flex items-center justify-between px-6 bg-white/80 backdrop-blur-xl border-b border-border relative z-10">
//       <div className="flex items-center gap-3">
//         <button className="text-muted-foreground hover:text-foreground transition-colors">
//           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//             <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
//           </svg>
//         </button>
//         <span className="font-semibold text-foreground text-sm">Recruiter Portal</span>
//         <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
//           style={{ background: "linear-gradient(90deg, #2563eb, #9333ea)" }}>EMPLOYER</span>
//         <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
//           <Award size={12} /> Top 5% recruiter this month
//         </div>
//       </div>
//       <div className="flex items-center gap-3">
//         <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-200 shadow-sm" style={{ background: "linear-gradient(90deg,#dcfce7,#bbf7d0)", color: "#15803d" }}>
//           <Check size={12} strokeWidth={3} /> KYC VERIFIED
//         </div>
//         <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
//           <Bell size={16} />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
//           <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
//         </button>
//         <div className="flex items-center gap-2 pl-3 border-l border-border">
//           <div className="text-right">
//             <div className="text-xs font-semibold text-foreground">New Recruiter</div>
//             <div className="text-[10px] text-muted-foreground">srikanth.anisam@tpobridge.com</div>
//           </div>
//           <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white"
//             style={{ background: "linear-gradient(135deg, #2563eb, #9333ea)" }}>S</div>
//         </div>
//       </div>
//     </header>
//   );
// }

// // ─── Hero Stats Banner ───────────────────────────────────────────────────────

// function HeroStatsBanner() {
//   const stats = [
//     { label: "Active Drives", value: "12", delta: "+3 this week", icon: Target, from: "#2563eb", to: "#3b82f6" },
//     { label: "Applicants", value: "1,284", delta: "+182 today", icon: Users, from: "#9333ea", to: "#3b82f6" },
//     { label: "Offers Made", value: "96", delta: "+11 this week", icon: Award, from: "#f59e0b", to: "#ef4444" },
//     { label: "Success Rate", value: "87%", delta: "▲ 4.2%", icon: TrendingUp, from: "#10b981", to: "#06b6d4" },
//   ];
//   return (
//     <div className="relative mx-6 mt-5 mb-1 rounded-2xl overflow-hidden border border-white/40 shadow-xl"
//       style={{ background: "linear-gradient(120deg,#1e3a8a 0%,#1e3a8a 45%,#1e40af 100%)" }}>
//       <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #2563eb 0%, transparent 40%), radial-gradient(circle at 80% 60%, #9333ea 0%, transparent 45%)" }} />
//       <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
//       <div className="relative px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
//         <div className="max-w-xl">
//           <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/90 text-[11px] font-semibold tracking-wide mb-2">
//             <Zap size={11} className="text-yellow-300" /> RECRUITER DASHBOARD
//           </div>
//           <h1 className="text-white text-2xl font-bold tracking-tight">Hire smarter from 500+ campuses</h1>
//           <p className="text-white/70 text-sm mt-1">Launch drives, manage TPO conversations, and track every offer — all in one place.</p>
//         </div>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:min-w-[560px]">
//           {stats.map((s) => (
//             <div key={s.label} className="group relative rounded-xl p-3 bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-all hover:-translate-y-0.5">
//               <div className="flex items-center justify-between mb-1.5">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
//                   style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}>
//                   <s.icon size={15} className="text-white" />
//                 </div>
//                 <span className="text-[10px] text-white/70 font-medium">{s.delta}</span>
//               </div>
//               <div className="text-white text-xl font-bold leading-none">{s.value}</div>
//               <div className="text-white/60 text-[11px] mt-1">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step Progress Bar ────────────────────────────────────────────────────────

// function StepBar({ step }: { step: Step }) {
//   const steps = [
//     { n: 1, label: "Drive Details" },
//     { n: 2, label: "Requirements" },
//     { n: 3, label: "Messages" },
//     { n: 4, label: "Drive Summary" },
//   ];
//   return (
//     <div className="flex items-center w-full bg-white rounded-xl border border-border px-6 py-3 shadow-sm">
//       {steps.map((s, i) => {
//         const done = step > s.n;
//         const active = step === s.n;
//         return (
//           <div key={s.n} className="flex items-center flex-1 last:flex-none">
//             <div className="flex items-center gap-2">
//               <span
//                 className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border-2 transition-all ${
//                   done ? "border-green-500 bg-green-500 text-white"
//                   : active ? "text-white border-transparent"
//                   : "border-gray-300 bg-white text-gray-400"
//                 }`}
//                 style={active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//               >
//                 {done ? <Check size={11} strokeWidth={3} /> : s.n}
//               </span>
//               <span className={`text-sm whitespace-nowrap ${done ? "text-green-600 font-medium" : active ? "text-gray-900 font-semibold" : "text-gray-400 font-medium"}`}>
//                 {s.label}
//               </span>
//             </div>
//             {i < steps.length - 1 && (
//               <div className="flex-1 h-px mx-3 min-w-[20px]" style={{ background: done ? "#22c55e" : "#e5e7eb" }} />
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Live Preview Panel (Steps 2 & 3 only) ───────────────────────────────────

// function LivePreview({ step, drive, requirements }: { step: Step; drive: DriveDetails; requirements: Requirement[] }) {
//   const req = requirements[0];
//   if (step === 2) {
//     return (
//       <div className="w-64 flex-shrink-0">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">THIS IS HOW TPOs WILL SEE IT</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border">
//             <div className="flex items-center gap-1.5 mb-2">
//               <div className="w-6 h-6 rounded bg-gray-200" />
//               <div>
//                 <div className="text-xs font-semibold">{req?.roleTitle || "Software Engineer"}</div>
//                 <div className="flex gap-1 mt-0.5">
//                   <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-100 text-blue-700">{req?.employmentType || "Full-time"}</span>
//                   <span className="px-1.5 py-0.5 rounded text-[9px] text-muted-foreground border border-border">{req?.yearOfPassing[0] || "2026"}</span>
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-1 text-[10px]">
//               {[["Job Type", req?.employmentType || "Full-time"], ["CTC / Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"]].map(([label, val]) => (
//                 <div key={label} className="flex justify-between">
//                   <span className="text-muted-foreground">{label}</span>
//                   <span className="font-medium">{val}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-2 pt-2 border-t border-border">
//               <div className="text-[9px] text-muted-foreground mb-1">Eligible Branches ({req?.eligibleBranches.length || 4})</div>
//               <div className="flex flex-wrap gap-1">
//                 {(req?.eligibleBranches || ["CSE", "IT", "ECE", "Mechanical"]).slice(0, 4).map(b => (
//                   <span key={b} className="flex items-center gap-1 text-[9px] text-foreground">
//                     <span className="w-1.5 h-1.5 rounded-full bg-green-400" />{b}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//           <div className="mt-3 p-2 rounded-lg" style={{ background: "#dbeafe" }}>
//             <div className="text-[10px] font-semibold" style={{ color: "#2563eb" }}>COLLEGES MATCHING CRITERIA</div>
//             <div className="text-2xl font-bold mt-1" style={{ color: "#2563eb" }}>245 <span className="text-sm font-normal">(estimated)</span></div>
//           </div>
//         </div>
//       </div>
//     );
//   }
//   if (step === 3) {
//     return (
//       <div className="w-64 flex-shrink-0 space-y-3">
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-2 h-2 rounded-full bg-green-400" />
//             <span className="text-xs font-semibold text-foreground">Live Preview</span>
//           </div>
//           <div className="text-[10px] text-muted-foreground mb-2">WHAT TPOs WILL SEE</div>
//           <div className="bg-gray-50 rounded-lg p-3 border border-border text-[10px] space-y-1.5">
//             <div className="font-semibold text-xs">TPObridge</div>
//             <div className="text-muted-foreground">We are excited to announce our hiring drive for {req?.roleTitle || "Software Engineer"}...</div>
//           </div>
//         </div>
//         <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
//           <div className="text-xs font-semibold mb-3">Drive Summary</div>
//           {[["Company", drive.companyName || "TPObridge"], ["Role", req?.roleTitle || "Software Engineer"], ["CTC/Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"], ["Eligible Colleges (Est.)", "245"], ["Response Deadline", drive.responseDeadline || "25 June 2026"]].map(([label, val]) => (
//             <div key={label} className="flex justify-between text-[10px] py-0.5">
//               <span className="text-muted-foreground">{label}</span>
//               <span className="font-medium">{val}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }
//   // Step 1: no side panel (removed)
//   return null;
// }

// // ─── Step 1: Drive Details ────────────────────────────────────────────────────

// function Step1({ drive, setDrive }: { drive: DriveDetails; setDrive: (d: DriveDetails) => void }) {
//   const fileRef = useRef<HTMLInputElement>(null);
//   const update = (key: keyof DriveDetails, val: string | null) => setDrive({ ...drive, [key]: val });
//   const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => update("logo", reader.result as string);
//     reader.readAsDataURL(file);
//   };
//   return (
//     <div className="space-y-4">
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <Building2 size={12} />
//           </div>
//           <h3 className="font-semibold text-foreground">Company & Drive Information</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Logo</label>
//             <div onClick={() => fileRef.current?.click()}
//               className="w-full h-32 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               {drive.logo ? (
//                 <img src={drive.logo} className="w-full h-full object-contain rounded-xl p-2" alt="logo" />
//               ) : (
//                 <>
//                   <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1" style={{ background: "#dbeafe" }}>
//                     <Upload size={14} style={{ color: "#2563eb" }} />
//                   </div>
//                   <span className="text-[10px] text-muted-foreground text-center">Upload Logo<br />PNG or JPG · Square</span>
//                 </>
//               )}
//             </div>
//             <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Name</label>
//             <input value={drive.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Company Pending"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Name <span className="text-red-400">*</span></label>
//           <input value={drive.driveName} onChange={(e) => update("driveName", e.target.value)} placeholder="Enter drive name"
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//         </div>
//         <div className="mt-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
//             Company Description <span className="text-[10px] text-muted-foreground font-normal">(will be pre-filled for future drives)</span>
//           </label>
//           <textarea value={drive.companyDescription} onChange={(e) => update("companyDescription", e.target.value)} rows={3}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
//             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
//           </div>
//           <h3 className="font-semibold text-foreground">Location & Mode</h3>
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Mode <span className="text-red-400">*</span></label>
//         <div className="flex flex-wrap gap-3 mb-5">
//           {(["On-campus", "Virtual", "Hybrid"] as DriveMode[]).map((m) => (
//             <button key={m} onClick={() => update("driveMode", m)}
//               className={`px-8 py-3.5 rounded-xl text-sm font-semibold transition-all text-center ${drive.driveMode === m ? "text-white shadow-md" : "bg-white border border-border text-muted-foreground hover:border-blue-300"}`}
//               style={drive.driveMode === m ? { background: "#2563eb" } : {}}>
//               {m}
//             </button>
//           ))}
//         </div>
//         <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Response Deadline <span className="text-red-400">*</span></label>
//         <div className="relative w-60">
//           <input type="date" value={drive.responseDeadline} onChange={(e) => update("responseDeadline", e.target.value)}
//             className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           <p className="text-[10px] text-muted-foreground mt-1">TPO responses will stop being accepted after this date.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 2: Requirements ─────────────────────────────────────────────────────

// function Step2({ requirements, setRequirements }: { requirements: Requirement[]; setRequirements: (r: Requirement[]) => void }) {
//   const [activeReq, setActiveReq] = useState(0);
//   const updateReq = (idx: number, patch: Partial<Requirement>) =>
//     setRequirements(requirements.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
//   const toggleItem = (idx: number, field: "yearOfPassing" | "eligibleBranches" | "degreeTypes", val: string) => {
//     const arr = requirements[idx][field];
//     updateReq(idx, { [field]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] });
//   };
//   const req = requirements[activeReq] || requirements[0];
//   return (
//     <div className="space-y-4">
//       <div className="flex items-center gap-2 flex-wrap">
//         {requirements.map((r, i) => (
//           <button key={r.id} onClick={() => setActiveReq(i)}
//             className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${activeReq === i ? "border-blue-300 bg-blue-50 text-blue-700" : "border-border bg-white text-muted-foreground hover:border-blue-200"}`}>
//             Requirement #{i + 1}
//             {r.roleTitle && <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "#dbeafe", color: "#2563eb" }}>{r.roleTitle}</span>}
//           </button>
//         ))}
//         <button onClick={() => { setRequirements([...requirements, defaultRequirement()]); setActiveReq(requirements.length); }}
//           className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-dashed border-border text-muted-foreground hover:border-blue-400 hover:text-blue-600 transition-all">
//           <Plus size={13} /> Add Role
//         </button>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Briefcase size={12} /></div>
//           <h3 className="font-semibold">Role Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Role / Job Title <span className="text-red-400">*</span></label>
//             <input value={req.roleTitle} onChange={(e) => updateReq(activeReq, { roleTitle: e.target.value })} placeholder="e.g. Software Engineer"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Employment Type <span className="text-red-400">*</span></label>
//             <div className="flex gap-2">
// {(["Full-time", "Internship", "Part-time"] as EmploymentType[]).map((t) => (
//                 <button key={t} onClick={() => updateReq(activeReq, { employmentType: t })}
//                   className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${req.employmentType === t ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                   style={req.employmentType === t ? { background: "#2563eb" } : {}}>{t}</button>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">CTC / Stipend</label>
//             <div className="relative">
//               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">₹</span>
//               <input value={req.ctcStipend} onChange={(e) => updateReq(activeReq, { ctcStipend: e.target.value })} placeholder="e.g. 4.5 LPA"
//                 className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//             </div>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Candidates Needed (N) <span className="text-red-400">*</span></label>
//             <input value={req.candidatesNeeded} onChange={(e) => updateReq(activeReq, { candidatesNeeded: e.target.value })} placeholder="e.g. 50"
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Users size={12} /></div>
//           <h3 className="font-semibold">Eligibility Criteria</h3>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Year of Passing (YOP) <span className="text-red-400">*</span></label>
//           <div className="flex flex-wrap gap-2">
//             {PASSING_YEARS.map((y) => (
//               <button key={y} onClick={() => toggleItem(activeReq, "yearOfPassing", y)}
//                 className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${req.yearOfPassing.includes(y) ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
//                 style={req.yearOfPassing.includes(y) ? { background: "#2563eb" } : {}}>{y}</button>
//             ))}
//           </div>
//         </div>
//         <div className="mb-5">
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Eligible Branches</label>
//           <div className="flex flex-wrap gap-2">
//             {req.eligibleBranches.map((b) => (
//               <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {b}<button onClick={() => toggleItem(activeReq, "eligibleBranches", b)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Branches
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_BRANCHES.filter(b => !req.eligibleBranches.includes(b)).map(b => (
//                   <button key={b} onClick={() => toggleItem(activeReq, "eligibleBranches", b)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{b}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//         <div>
//           <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Degree Type</label>
//           <div className="flex flex-wrap gap-2">
//             {req.degreeTypes.map((d) => (
//               <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
//                 {d}<button onClick={() => toggleItem(activeReq, "degreeTypes", d)}><X size={10} strokeWidth={3} /></button>
//               </span>
//             ))}
//             <div className="relative group">
//               <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
//                 <Plus size={11} /> Add Degree Type
//               </button>
//               <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
//                 {ALL_DEGREES.filter(d => !req.degreeTypes.includes(d)).map(d => (
//                   <button key={d} onClick={() => toggleItem(activeReq, "degreeTypes", d)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{d}</button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Academic Requirements</h3>
//         </div>
//         <div className="grid grid-cols-3 gap-4 mb-4">
//           {[{ label: "Min CGPA", field: "minCGPA" as const }, { label: "Backlogs", field: "backlogs" as const }, { label: "Year Gap Policy", field: "yearGapPolicy" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "Allowed", "Not Allowed", "6.0", "6.5", "7.0", "7.5", "8.0"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//             </div>
//           ))}
//         </div>
//         <div className="grid grid-cols-3 gap-4">
//           {[{ label: "Min 10th %", field: "min10th" as const }, { label: "Min 12th %", field: "min12th" as const }, { label: "Min Diploma %", field: "minDiploma" as const }].map(({ label, field }) => (
//             <div key={field}>
//               <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
//               <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
//                 className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
//                 {["No bar", "50%", "55%", "60%", "65%", "70%", "75%", "80%"].map((opt) => <option key={opt}>{opt}</option>)}
//               </select>
//            </div>
//           ))}
//         </div>
//       </div>

//       <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
//           <h3 className="font-semibold">Additional Details</h3>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mb-5">
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Job Description (2–3 lines)</label>
//             <textarea
//               value={req.jobDescription}
//               onChange={(e) => updateReq(activeReq, { jobDescription: e.target.value })}
//               placeholder="Brief role description..."
//               rows={3}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Upload JD File (PDF, DOC, DOCX)</label>
//             <label className="w-full h-[88px] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
//               <Upload size={14} style={{ color: "#2563eb" }} />
//               <span className="text-xs mt-1" style={{ color: "#2563eb" }}>
//                 {req.jdFileName ? req.jdFileName : "Choose file or drag and drop"}
//               </span>
//               <span className="text-[10px] text-muted-foreground mt-0.5">Max size 10 MB</span>
//               <input
//                 type="file"
//                 accept=".pdf,.doc,.docx"
//                 className="hidden"
//                 onChange={(e) => updateReq(activeReq, { jdFileName: e.target.files?.[0]?.name || null })}
//               />
//             </label>
//           </div>
//         </div>
       
//       </div>
//     </div>
//   );
// }

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// // ─── Step 3: Messages ─────────────────────────────────────────────────────────

// type MessageKey = "preForm" | "postSubmission" | "whatNext";
// interface Messages { preForm: string; postSubmission: string; whatNext: string; }

// function Step3({ messages, setMessages, drive, req }: {
//   messages: Messages;
//   setMessages: (m: Messages) => void;
//   drive: DriveDetails;
//   req: Requirement;
// }) {
//   const [editingMsg, setEditingMsg] = useState<MessageKey | null>(null);
//   const [tones, setTones] = useState<Record<MessageKey, string>>({
//     preForm: "Professional", postSubmission: "Professional", whatNext: "Professional",
//   });

//   const companyName = drive.companyName || "Company Pending";
//   const driveName = drive.driveName || "jhfwejk";
//   const roleName = req.roleTitle || "Software Engineer";
//   const deadline = drive.responseDeadline || "2026-06-24";

//   const defaultMessages: Record<MessageKey, string> = {
//     preForm: `Dear <College Name>,\n\nWe are excited to announce our hiring drive for ${roleName}. We are looking for talented and passionate students from your esteemed institution to join ${companyName} and be a part of our growth journey.\n\nPlease fill out the interest form to help us know more about your college and student strength.`,
//     postSubmission: `Thank you, <TPO Name>!\n\nWe've received your submission for ${driveName}. Our team will review it within 48 hours and get back to you shortly.`,
//     whatNext: `Our team will review all responses by ${deadline}.\n\nShortlisted colleges will receive an email with drive dates and further details.\n\nFor queries, reach out to us at support@${companyName.toLowerCase().replace(/\s+/g, "")}.com`,
//   };

//   const getValue = (key: MessageKey) => messages[key] || defaultMessages[key];

//   const msgDefs = [
//     { key: "preForm" as MessageKey, num: 1, label: "Pre-Form Introduction Message", subtitle: "Shown before TPO fills the form" },
//     { key: "postSubmission" as MessageKey, num: 2, label: "Post-Submission Confirmation Message", subtitle: "Shown after TPO submits the form" },
//     { key: "whatNext" as MessageKey, num: 3, label: "What Happens Next", subtitle: "Shown to set expectations for the next steps" },
//   ];

//   const TONES = ["Professional", "Friendly", "Urgent"];

//   const timelineSteps = [
//     { label: "Pre-Form\nIntroduction", active: true },
//     { label: "Form\nSubmission", active: false },
//     { label: "Drive\nConfirmation", active: false },
//     { label: "Shortlisting &\nEmailing", active: false },
//     { label: "Drive\nInvitation", active: false },
//   ];

//   return (
//     <div className="space-y-4">
//       {/* Message Timeline Card */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-4">Message Timeline</div>
//         <div className="flex items-start gap-0">
//           {timelineSteps.map((t, i) => (
//             <div key={i} className="flex items-start flex-1 last:flex-none">
//               <div className="flex flex-col items-center flex-shrink-0">
//                 {/* Circle */}
//                 <div
//                   className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
//                     t.active ? "border-transparent" : "border-gray-200 bg-white"
//                   }`}
//                   style={t.active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
//                 >
//                   {t.active ? (
//                     <Check size={13} className="text-white" strokeWidth={3} />
//                   ) : (
//                     <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
//                   )}
//                 </div>
//                 {/* Label */}
//                 <div className={`text-[10px] text-center mt-1.5 leading-tight whitespace-pre-line font-medium ${t.active ? "text-gray-800" : "text-gray-400"}`}>
//                   {t.label}
//                 </div>
//               </div>
//               {/* Connector line */}
//               {i < timelineSteps.length - 1 && (
//                 <div className="flex-1 h-px mt-3.5 mx-1" style={{ background: "#e5e7eb" }} />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Message Builder */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-5">
//         <div className="text-sm font-semibold text-gray-900 mb-1">Message Builder</div>
//         <p className="text-xs text-gray-500 mb-5">
//           Craft clear and engaging messages for TPOs. Use tokens like{" "}
//           <code className="px-1.5 py-0.5 rounded text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-100">
//             {"{{college_name}}"}
//           </code>{" "}
//           for personalization.
//         </p>

//         <div className="space-y-4">
//           {msgDefs.map((msg) => {
//             const isEditing = editingMsg === msg.key;
//             const charCount = getValue(msg.key).length;

//             return (
//               <div key={msg.key} className="rounded-xl border border-gray-200 overflow-hidden">
//                 <div className="grid grid-cols-[240px_1fr] divide-x divide-gray-100">
//                   {/* LEFT — number + label + subtitle only */}
//                   <div className="px-5 py-5 flex flex-col gap-2">
//                     <div className="flex items-start gap-3">
//                       <span
//                         className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
//                         style={{ background: "#2563eb" }}
//                       >
//                         {msg.num}
//                       </span>
//                       <div>
//                         <div className="text-sm font-semibold text-gray-900">{msg.label}</div>
//                         <div className="text-[11px] text-gray-400 mt-0.5">{msg.subtitle}</div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* RIGHT — Edit button, message, tone row */}
//                   <div className="px-5 py-5 flex flex-col gap-3">
//                     {/* Edit button top right */}
//                     <div className="flex justify-end">
//                       <button
//                         onClick={() => setEditingMsg(isEditing ? null : msg.key)}
//                         className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
//                       >
//                         <Edit3 size={12} /> {isEditing ? "Done" : "Edit"}
//                       </button>
//                     </div>

//                     {/* Message content or textarea */}
//                     {isEditing ? (
//                       <>
//                         <textarea
//                           value={getValue(msg.key)}
//                           onChange={(e) => setMessages({ ...messages, [msg.key]: e.target.value })}
//                           rows={5}
//                           className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none font-normal"
//                         />
//                         <div className="flex flex-wrap gap-1.5">
//                           {["{{college_name}}", "{{tpo_name}}", "{{drive_name}}", "{{response_deadline}}", "{{company_name}}"].map(tok => (
//                             <button
//                               key={tok}
//                               onClick={() => setMessages({ ...messages, [msg.key]: getValue(msg.key) + " " + tok })}
//                               className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
//                             >
//                               {tok}
//                             </button>
//                           ))}
//                         </div>
//                       </>
//                     ) : (
//                       <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
//                         {getValue(msg.key)}
//                       </div>
//                     )}

//                     {/* Bottom row — tone buttons left, char count right */}
//                     <div className="flex items-center justify-between mt-auto pt-2">
//                       <div className="flex items-center gap-2">
//                         {TONES.map((tone) => {
//                           const active = tones[msg.key] === tone;
//                           return (
//                             <button
//                               key={tone}
//                               onClick={() => setTones({ ...tones, [msg.key]: tone })}
//                               className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
//                                 active
//                                   ? "text-white border-transparent"
//                                   : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"
//                               }`}
//                               style={active ? { background: "#2563eb" } : {}}
//                             >
//                               {tone}
//                             </button>
//                           );
//                         })}
//                       </div>
//                       <div className="text-[11px] text-gray-400 font-medium">{charCount} / 288</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Step 4: Drive Summary ────────────────────────────────────────────────────

// function Step4({ drive, requirements }: { drive: DriveDetails; requirements: Requirement[] }) {
//   const [contactName, setContactName] = useState("Rahul Sharma – Talent Acquisition Manager");
//   const [contactEmail, setContactEmail] = useState("rahul@company.com");
//   const [showContact, setShowContact] = useState(true);
//   const [linkGenerated, setLinkGenerated] = useState(false);
//   const [showPreview, setShowPreview] = useState(false);

//   const overviewFields = [
//     { icon: <Building2 size={16} style={{ color: "#2563eb" }} />, label: "Company", value: drive.companyName || "TPObridge" },
//     { icon: <FileText size={16} style={{ color: "#2563eb" }} />, label: "Drive Name", value: drive.driveName || "—" },
//     { icon: <Users size={16} style={{ color: "#2563eb" }} />, label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, label: "Mode", value: drive.driveMode || "On-campus" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Deadline", value: drive.responseDeadline || "—" },
//     { icon: <MapPin size={16} style={{ color: "#2563eb" }} />, label: "States", value: "All India" },
//     { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Months", value: "TBD" },
//     { icon: <Briefcase size={16} style={{ color: "#2563eb" }} />, label: "Requirements", value: `${requirements.length} role${requirements.length > 1 ? "s" : ""}` },
//   ];

//  const req = requirements[0];

//   return (
//     <div className="space-y-5">

//       {/* ── Preview Form Modal ─────────────────────────────────────────── */}
//       {showPreview && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//           style={{ background: "rgba(15,10,40,0.55)" }}
//           onClick={() => setShowPreview(false)}
//         >
//           <div
//             className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
//             style={{ maxHeight: "90vh" }}
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div
//               className="relative px-6 py-5 flex-shrink-0"
//               style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}
//             >
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
//               >
//                 <X size={14} className="text-white" />
//               </button>
//               <div className="flex items-center gap-4">
//                 {drive.logo ? (
//                   <img src={drive.logo} className="w-14 h-14 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
//                 ) : (
//                   <div className="w-14 h-14 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-xl"
//                     style={{ background: "rgba(255,255,255,0.15)" }}>
//                     {(drive.companyName || "T").charAt(0)}
//                   </div>
//                 )}
//                 <div>
//                   <div className="text-white font-bold text-xl leading-tight">{drive.companyName || "TPObridge"}</div>
//                   <div className="text-white/70 text-xs mt-1">{drive.driveName || "Campus Drive"}</div>
//                   <div className="flex items-center gap-2 mt-2">
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
//                     <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline || "—"}</span>
//                   </div>
//                 </div>
//               </div>
//               {/* TPO form label */}
//               <div className="mt-4 flex items-center gap-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
//                 <span className="text-white/80 text-[11px] font-medium">This is how TPOs will see your drive form</span>
//               </div>
//             </div>

//             {/* Scrollable body */}
//             <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

//               {/* Company Description */}
//               {drive.companyDescription && (
//                 <div className="rounded-xl border border-border p-4 bg-gray-50">
//                   <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
//                   <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
//                 </div>
//               )}

//               {/* Role cards */}
//               {requirements.map((r, idx) => (
//                 <div key={r.id} className="rounded-xl border border-border overflow-hidden">
//                   {/* Role header */}
//                   <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
//                     <div className="flex items-center gap-2">
//                       <Briefcase size={14} style={{ color: "#2563eb" }} />
//                       <span className="text-sm font-bold" style={{ color: "#2563eb" }}>
//                         Role {idx + 1}: {r.roleTitle || "Untitled Role"}
//                       </span>
//                     </div>
//                     <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>
//                       {r.employmentType}
//                     </span>
//                   </div>

//                   <div className="p-5 space-y-4">
//                     {/* Key stats row */}
//                     <div className="grid grid-cols-3 gap-3">
//                       {[
//                         { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
//                         { label: "Openings", value: r.candidatesNeeded || "—" },
//                         { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
//                       ].map(({ label, value }) => (
//                         <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
//                           <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
//                           <div className="text-sm font-bold text-gray-900">{value}</div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Eligible Branches */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.eligibleBranches.map(b => (
//                           <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Degree Types */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Degree Types</div>
//                       <div className="flex flex-wrap gap-1.5">
//                         {r.degreeTypes.map(d => (
//                           <span key={d} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
//                             style={{ background: "#dbeafe", color: "#1d4ed8" }}>{d}</span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Academic Requirements */}
//                     <div>
//                       <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
//                       <div className="grid grid-cols-3 gap-2">
//                         {[
//                           { label: "Min CGPA", value: r.minCGPA },
//                           { label: "Backlogs", value: r.backlogs },
//                           { label: "Year Gap", value: r.yearGapPolicy },
//                           { label: "Min 10th %", value: r.min10th },
//                           { label: "Min 12th %", value: r.min12th },
//                           { label: "Min Diploma %", value: r.minDiploma },
//                         ].map(({ label, value }) => (
//                           <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
//                             <span className="text-gray-500 font-semibold">{label}</span>
//                             <span className="font-bold text-gray-900">{value}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* TPO Interest Form Fields */}
//               <div className="rounded-xl border border-border overflow-hidden">
//                 <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
//                   <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
//                   <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields that TPOs will fill when responding</div>
//                 </div>
//                 <div className="p-5 space-y-3">
//                   {[
//                     { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
//                     { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
//                     { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
//                     { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
//                     { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
//                     { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
//                   ].map(({ label, placeholder, required }) => (
//                     <div key={label}>
//                       <label className="text-xs font-bold text-gray-600 block mb-1">
//                         {label} {required && <span className="text-red-500">*</span>}
//                       </label>
//                       <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">
//                         {placeholder}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>

//             {/* Modal Footer */}
//             <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
//               <span className="text-xs text-gray-500 font-medium">Preview only — TPOs see this when they open your drive link</span>
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 Close Preview
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Drive Overview */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">Drive Overview</div>
//             <div className="text-[11px] text-gray-400">All the key details of your drive at a glance.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-4 gap-4">
//           {overviewFields.map(({ icon, label, value }) => (
//             <div key={label} className="flex flex-col gap-2">
//               <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
//                 {icon} {label}
//               </div>
//               <div className="text-sm font-semibold text-gray-900">{value}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Preview & Share */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-5">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Eye size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div className="text-sm font-semibold text-gray-900">Preview & Share</div>
//         </div>
//         <div className="grid grid-cols-2 gap-4">
//           {/* Preview Form */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Preview Form</div>
//             <div className="text-[11px] text-gray-400 mb-4">See how the application form will appear to TPOs.</div>
//             <button
//               onClick={() => setShowPreview(true)}
//               className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
//               <Eye size={14} /> Preview Form
//             </button>
//           </div>
//           {/* Generate Drive Link */}
//           <div className="rounded-xl border border-border p-5">
//             <div className="text-sm font-semibold text-gray-900 mb-1">Generate Drive Link</div>
//             <div className="text-[11px] text-gray-400 mb-4">Generate and share your drive link with TPOs.</div>
//             {linkGenerated ? (
//               <div className="space-y-2">
//                 <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs font-mono text-gray-600 truncate">
//                   https://tpo.app/campus/{(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026
//                 </div>
//                 <button
//                   onClick={() => navigator.clipboard?.writeText(`https://tpo.app/campus/${(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026`)}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-all"
//                 >
//                   <Copy size={13} /> Copy Link
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => setLinkGenerated(true)}
//                 className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={14} /> Generate Drive Link
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Recruiter Contact Information */}
//       <div className="bg-white rounded-xl border border-border shadow-sm p-6">
//         <div className="flex items-center gap-2 mb-1">
//           <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
//             <Users size={16} style={{ color: "#2563eb" }} />
//           </div>
//           <div>
//             <div className="text-sm font-semibold text-gray-900">
//               Recruiter Contact Information <span className="text-[11px] text-gray-400 font-normal">(Optional)</span>
//             </div>
//             <div className="text-[11px] text-gray-400">These details will be visible to shortlisted colleges.</div>
//           </div>
//         </div>
//         <div className="grid grid-cols-2 gap-5 mt-5">
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Person Name &amp; Role <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactName}
//               onChange={(e) => setContactName(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
//               Contact Email <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
//             </label>
//             <input
//               value={contactEmail}
//               onChange={(e) => setContactEmail(e.target.value)}
//               className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             />
//           </div>
//         </div>
//         <label className="flex items-center gap-2 mt-4 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={showContact}
//             onChange={(e) => setShowContact(e.target.checked)}
//             className="w-4 h-4 rounded accent-purple-600"
//           />
//           <span className="text-xs text-gray-600 font-medium">Show contact details to shortlisted colleges</span>
//         </label>
//       </div>
//     </div>
//   );
// }
// // ─── Campus Drive Wizard ──────────────────────────────────────────────────────

// function CampusDriveWizard({ onViewResponses }: { onViewResponses: () => void }) {
//   const [step, setStep] = useState<Step>(1);
//   const [savedDraft, setSavedDraft] = useState(false);
//   const [showLinksModal, setShowLinksModal] = useState(false);
//   const [drive, setDrive] = useState<DriveDetails>({
//     companyName: "Company Pending", driveName: "", companyDescription: "TPObridge is a SaaS platform for Employers and Colleges to connect for seamless campus hiring!",
//     driveMode: "On-campus", responseDeadline: "", logo: null,
//   });
//   const [requirements, setRequirements] = useState<Requirement[]>([defaultRequirement()]);
//   const [messages, setMessages] = useState<Messages>({ preForm: "", postSubmission: "", whatNext: "" });

//   const stepTitles: Record<Step, { title: string; subtitle: string }> = {
//     1: { title: "Campus Drive Creation", subtitle: "Create and configure your hiring drive" },
//     2: { title: "Job Requirements", subtitle: "Add one or more roles for this drive. TPOs respond to all roles in one form." },
//     3: { title: "TPO Messages", subtitle: "Write messages that TPOs will see. Use tokens like {{college_name}} for personalization." },
//     4: { title: "Drive Summary", subtitle: "Review your drive before launching." },
//   };

//   const handleSaveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

//   return (
//     <>
//       {/* My Created Links modal */}
//       {showLinksModal && <MyCreatedLinksModal onClose={() => setShowLinksModal(false)} />}

//       <div className="px-6 py-5">
//         <button onClick={() => step > 1 && setStep((step - 1) as Step)}
//           className={`flex items-center gap-1.5 text-sm mb-3 transition-all ${step > 1 ? "text-blue-600 hover:text-blue-800" : "opacity-0 pointer-events-none"}`}>
//           <ArrowLeft size={14} /> Back to {step === 2 ? "Drive Details" : step === 3 ? "Requirements" : "Messages"}
//         </button>

//         {/* Page header — with My Created Links button on Step 1 */}
//         <div className="flex items-center justify-between mb-5">
//           <div>
//             <h1 className="text-2xl font-bold text-foreground">{stepTitles[step].title}</h1>
//             <p className="text-sm text-muted-foreground mt-0.5">{stepTitles[step].subtitle}</p>
//           </div>
//           <div className="flex items-center gap-3">
//             {/* My Created Links button — only on Step 1 (Drive Details) */}
//             {step === 1 && (
//               <button
//                 onClick={() => setShowLinksModal(true)}
//                 className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
//                 style={{ background: "#2563eb" }}
//               >
//                 <Link2 size={15} /> My Created Links
//               </button>
//             )}
//             <span className="text-xs text-muted-foreground">Step {step} of 3</span>
//             <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
//               <div className="h-full rounded-full transition-all" style={{ width: `${(step / 3) * 100}%`, background: "#2563eb" }} />
//             </div>
//           </div>
//         </div>

//         <div className="mb-6"><StepBar step={step} /></div>

//         {/* Content area — full width on Step 1, side panel on Steps 2 & 3 */}
//         <div className={`flex gap-5 items-start ${step === 1 ? "" : ""}`}>
//           <div className="flex-1 min-w-0">
//             {step === 1 && <Step1 drive={drive} setDrive={setDrive} />}
//             {step === 2 && <Step2 requirements={requirements} setRequirements={setRequirements} />}
//             {step === 3 && <Step3 messages={messages} setMessages={setMessages} drive={drive} req={requirements[0]} />}
//             {step === 4 && <Step4 drive={drive} requirements={requirements} />}
//           </div>
          
//         </div>

//         <div className="flex items-center justify-between mt-6 pt-5 border-t border-border">
//           <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground" onClick={onViewResponses}>
//             <Eye size={14} /> View Responses
//           </button>
//           <div className="flex items-center gap-3">
//             <button onClick={handleSaveDraft}
//               className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${savedDraft ? "border-green-300 text-green-700 bg-green-50" : "border-border text-muted-foreground hover:border-blue-300 hover:text-blue-600"}`}>
//               {savedDraft ? <Check size={14} strokeWidth={3} /> : <Save size={14} />}
//               {savedDraft ? "Saved!" : "Save Draft"}
//             </button>
//             <button
//               onClick={() => step < 4 ? setStep((step + 1) as Step) : onViewResponses()}
//               className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
//               style={{ background: "#2563eb" }}>
//               {step === 4 ? "Finish & Launch 🚀" : step === 3 ? "Continue to Drive Summary →" : step === 2 ? "Continue to Messages →" : "Continue to Requirements →"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // ─── Placeholder Page ─────────────────────────────────────────────────────────

// function PlaceholderPage({ title }: { title: string }) {
//   return (
//     <div className="flex flex-col items-center justify-center h-full text-center py-24">
//       <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#dbeafe" }}>
//         <BarChart2 size={28} style={{ color: "#2563eb" }} />
//       </div>
//       <div className="text-lg font-semibold text-foreground mb-1">{title}</div>
//       <div className="text-sm text-muted-foreground">This page is coming soon.</div>
//     </div>
//   );
// }

// // ─── Main App ─────────────────────────────────────────────────────────────────

// export default function CampusDashboard() {
//   const [activePage, setActivePage] = useState<Page>("campus-drive");

//   return (
//     <div className="flex h-screen overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
//       <Sidebar activePage={activePage} setActivePage={setActivePage} />
//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         <Header />
//         <main className="flex-1 overflow-y-auto relative"
//           style={{ background: "radial-gradient(1200px 600px at -10% -10%, #dbeafe 0%, transparent 60%), radial-gradient(900px 500px at 110% 10%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f5f6fb 0%,#eff6ff 100%)" }}>
//           {activePage === "dashboard" && <HeroStatsBanner />}
//           {activePage === "campus-drive" && (
//             <CampusDriveWizard onViewResponses={() => setActivePage("drive-responses")} />
//           )}
//           {activePage === "drive-responses" && (
//             <DriveResponsesPage onCreateDrive={() => setActivePage("campus-drive")} />
//           )}
//           {activePage === "dashboard" && <PlaceholderPage title="Dashboard" />}
//           {activePage === "job-post" && <JobPostWizard />}
// {activePage === "job-responses" && <JobPostResponsesPage />}
// {activePage === "outbound" && <CampusOutboundLinksPage />}
//           {activePage === "hiring-requests" && <HiringRequestsPage />}
// {activePage === "profiles" && <ProfileSettingPage />}
//         </main>
//       </div>
//     </div>
//   );
// }

import { useState, useRef, useMemo } from "react";
import HiringRequestsPage from "./HiringRequestsPage";
import CampusOutboundLinksPage from "./CampusOutboundLinksPage";
import ProfileSettingPage from "./ProfileSettingPage";
import DashboardPage from "./DashboardPage";
import {
  LayoutDashboard, Link2, FileText, Briefcase, MessageSquare,
  Building2, Users, ChevronRight, Upload, Plus,
  X, Check, Edit3, AlertCircle, Zap, LogOut,
  Bell, HelpCircle, ArrowLeft, Eye, Save, Search,
  Filter, Download, TrendingUp, Clock, CheckCircle2,
  XCircle, Mail, Phone, MapPin, ExternalLink, BarChart2,
  RefreshCw, ChevronDown, Star, Award, Target, Inbox, GraduationCap,
  Copy,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
} from "recharts";
import JobPostWizard from "./JobPostWizard";
import JobPostResponsesPage from "./JobPostResponsesPage";

// Mini sparkline trend data for KPI cards
const KPI_SPARKLINES: Record<string, { v: number }[]> = {
  total: [{ v: 2 }, { v: 4 }, { v: 3 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 10 }],
  shortlisted: [{ v: 0 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }, { v: 2 }, { v: 3 }],
  confirmed: [{ v: 0 }, { v: 0 }, { v: 1 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }],
  pending: [{ v: 4 }, { v: 4 }, { v: 5 }, { v: 4 }, { v: 3 }, { v: 4 }, { v: 3 }],
};
// ─── Types ───────────────────────────────────────────────────────────────────

type DriveMode = "On-campus" | "Virtual" | "Hybrid";
type EmploymentType = "Full-time" | "Internship" | "Both";
type Step = 1 | 2 | 3 | 4;
type Page = "campus-drive" | "drive-responses" | "dashboard" | "job-post" | "job-responses" | "outbound" | "profiles" | "hiring-requests" | "launch-success" | "view-form";

interface DriveDetails {
  companyName: string;
  driveName: string;
  companyDescription: string;
  driveMode: DriveMode;
  responseDeadline: string;
  logo: string | null;
}

interface Requirement {
  id: string;
  roleTitle: string;
  employmentType: EmploymentType;
  ctcStipend: string;
  candidatesNeeded: string;
  yearOfPassing: string[];
  eligibleBranches: string[];
  degreeTypes: string[];
  minCGPA: string;
  backlogs: string;
  yearGapPolicy: string;
  min10th: string;
  min12th: string;
  minDiploma: string;
  jobDescription: string;
  jdFileName: string | null;
}

const defaultRequirement = (): Requirement => ({
  id: Math.random().toString(36).slice(2),
  roleTitle: "",
  employmentType: "Full-time",
  ctcStipend: "",
  candidatesNeeded: "",
  yearOfPassing: ["2026"],
  eligibleBranches: ["CSE", "IT", "ECE"],
  degreeTypes: ["B.Tech"],
  minCGPA: "No bar",
  backlogs: "Allowed",
  yearGapPolicy: "Allowed",
  min10th: "No bar",
  min12th: "No bar",
  minDiploma: "No bar",
  jobDescription: "",
  jdFileName: null,
});

const ALL_BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "EEE", "Civil", "Chemical", "Biotech"];
const ALL_DEGREES = ["B.Tech", "M.Tech", "B.E", "MCA", "MBA", "BCA", "B.Sc"];
const PASSING_YEARS = ["2024", "2025", "2026", "2027", "2028"];

// ─── Mock Data for Drive Link Responses ──────────────────────────────────────

const MOCK_DRIVES = [
  { id: "d1", name: "Software Engineer Drive – 2026", role: "Software Engineer", date: "25 Jun 2026", mode: "On-campus" },
  { id: "d2", name: "Data Analyst Hiring – 2026", role: "Data Analyst", date: "10 Jul 2026", mode: "Virtual" },
  { id: "d3", name: "Product Manager Campus Drive", role: "Product Manager", date: "5 Aug 2026", mode: "Hybrid" },
];

type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";
type DriveStage = "All Statuses" | "New" | "Email Sent" | "TPO Confirmed" | "Drive Date Locked" | "Drive Completed" | "Offers Made";

const DRIVE_STAGES: DriveStage[] = ["All Statuses", "New", "Email Sent", "TPO Confirmed", "Drive Date Locked", "Drive Completed", "Offers Made"];

const DRIVE_STAGE_CONFIG: Record<Exclude<DriveStage, "All Statuses">, { color: string; bg: string }> = {
  "New":              { color: "#6b7280", bg: "#f3f4f6" },
  "Email Sent":       { color: "#0369a1", bg: "#e0f2fe" },
  "TPO Confirmed":    { color: "#2563eb", bg: "#dbeafe" },
  "Drive Date Locked":{ color: "#d97706", bg: "#fef3c7" },
  "Drive Completed":  { color: "#16a34a", bg: "#dcfce7" },
  "Offers Made":      { color: "#1d4ed8", bg: "#dbeafe" },
};

interface CollegeResponse {
  id: string;
  college: string;
  location: string;
  tpoName: string;
  tpoEmail: string;
  tpoPhone: string;
  studentsCount: number;
  eligibleCount: number;
  respondedOn: string;
  status: ResponseStatus;
  driveStage: Exclude<DriveStage, "All Statuses">;
  rating: number;
  naac: string;
  website: string;
  established: string;
  totalFaculty: number;
  avgPackage: string;
}

const MOCK_RESPONSES: CollegeResponse[] = [
  { id: "r1", college: "IIT Bombay", location: "Mumbai, MH", tpoName: "Dr. Ramesh Iyer", tpoEmail: "tpo@iitb.ac.in", tpoPhone: "+91 98765 43210", studentsCount: 340, eligibleCount: 210, respondedOn: "12 Jun 2026", status: "Confirmed", driveStage: "Drive Date Locked", rating: 5, naac: "A++", website: "www.iitb.ac.in", established: "1958", totalFaculty: 620, avgPackage: "₹18 LPA" },
  { id: "r2", college: "NIT Trichy", location: "Trichy, TN", tpoName: "Prof. Sunita Rao", tpoEmail: "placements@nitt.edu", tpoPhone: "+91 87654 32109", studentsCount: 280, eligibleCount: 185, respondedOn: "13 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.nitt.edu", established: "1964", totalFaculty: 380, avgPackage: "₹12 LPA" },
  { id: "r3", college: "BITS Pilani", location: "Pilani, RJ", tpoName: "Mr. Anil Kumar", tpoEmail: "tpo@bits.ac.in", tpoPhone: "+91 76543 21098", studentsCount: 310, eligibleCount: 240, respondedOn: "14 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 5, naac: "A+", website: "www.bits-pilani.ac.in", established: "1964", totalFaculty: 450, avgPackage: "₹14 LPA" },
  { id: "r4", college: "VIT Vellore", location: "Vellore, TN", tpoName: "Dr. Meera Nair", tpoEmail: "placements@vit.ac.in", tpoPhone: "+91 65432 10987", studentsCount: 520, eligibleCount: 380, respondedOn: "14 Jun 2026", status: "Confirmed", driveStage: "Offers Made", rating: 4, naac: "A+", website: "www.vit.ac.in", established: "1984", totalFaculty: 790, avgPackage: "₹9 LPA" },
  { id: "r5", college: "SRM Institute", location: "Chennai, TN", tpoName: "Ms. Priya Das", tpoEmail: "tpo@srmist.edu.in", tpoPhone: "+91 54321 09876", studentsCount: 460, eligibleCount: 290, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A+", website: "www.srmist.edu.in", established: "1985", totalFaculty: 600, avgPackage: "₹8 LPA" },
  { id: "r6", college: "Manipal Institute", location: "Manipal, KA", tpoName: "Mr. Suresh Bhat", tpoEmail: "placement@manipal.edu", tpoPhone: "+91 43210 98765", studentsCount: 390, eligibleCount: 245, respondedOn: "15 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 4, naac: "A", website: "www.manipal.edu", established: "1953", totalFaculty: 540, avgPackage: "₹7.5 LPA" },
  { id: "r7", college: "PSG Tech", location: "Coimbatore, TN", tpoName: "Dr. Kavitha S", tpoEmail: "tpo@psgtech.edu", tpoPhone: "+91 32109 87654", studentsCount: 220, eligibleCount: 160, respondedOn: "16 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed", rating: 3, naac: "A", website: "www.psgtech.edu", established: "1951", totalFaculty: 290, avgPackage: "₹6 LPA" },
  { id: "r8", college: "Amrita University", location: "Coimbatore, TN", tpoName: "Prof. Deepak Nair", tpoEmail: "placements@amrita.edu", tpoPhone: "+91 21098 76543", studentsCount: 175, eligibleCount: 110, respondedOn: "16 Jun 2026", status: "Rejected", driveStage: "New", rating: 3, naac: "A+", website: "www.amrita.edu", established: "1994", totalFaculty: 310, avgPackage: "₹5.5 LPA" },
  { id: "r9", college: "Thapar Institute", location: "Patiala, PB", tpoName: "Ms. Ritu Sharma", tpoEmail: "tpo@thapar.edu", tpoPhone: "+91 10987 65432", studentsCount: 198, eligibleCount: 145, respondedOn: "17 Jun 2026", status: "Withdrawn", driveStage: "New", rating: 4, naac: "A", website: "www.thapar.edu", established: "1956", totalFaculty: 350, avgPackage: "₹8 LPA" },
  { id: "r10", college: "Jadavpur University", location: "Kolkata, WB", tpoName: "Dr. Souvik Sen", tpoEmail: "placement@jadavpur.edu", tpoPhone: "+91 98765 12345", studentsCount: 265, eligibleCount: 190, respondedOn: "17 Jun 2026", status: "Pending", driveStage: "Email Sent", rating: 5, naac: "A+", website: "www.jadavpur.edu", established: "1955", totalFaculty: 410, avgPackage: "₹9.5 LPA" },
];

const CHART_DATA = [
  { day: "Jun 10", responses: 2 },
  { day: "Jun 11", responses: 5 },
  { day: "Jun 12", responses: 8 },
  { day: "Jun 13", responses: 12 },
  { day: "Jun 14", responses: 18 },
  { day: "Jun 15", responses: 22 },
  { day: "Jun 16", responses: 28 },
  { day: "Jun 17", responses: 31 },
];

const BRANCH_DATA = [
  { name: "CSE", value: 38 },
  { name: "IT", value: 22 },
  { name: "ECE", value: 18 },
  { name: "Mechanical", value: 12 },
  { name: "Others", value: 10 },
];
const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
  Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} /> },
  Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} /> },
  Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} /> },
  Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} /> },
};

// ─── Mock Created Campus Drive Links ─────────────────────────────────────────

const MOCK_CREATED_LINKS = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Software Engineer",
    status: "Active",
    createdOn: "Created (5) : Jun 12, 2026",
    responses: 12,
    url: "https://tpo.app/campus/techcorp-swe-2026",
    avatar: "T",
    avatarBg: "from-blue-500 to-blue-700",
  },
  {
    id: 2,
    company: "Infosys Limited",
    role: "System Analyst",
    status: "Active",
    createdOn: "Created (5) : May 14, 2026",
    responses: 45,
    url: "https://tpo.app/campus/infosys-sa-2026",
    avatar: "I",
    avatarBg: "from-blue-500 to-blue-700",
  },
  {
    id: 3,
    company: "Wipro Technologies",
    role: "Data Analyst",
    status: "Active",
    createdOn: "Created (5) : Apr 20, 2026",
    responses: 31,
    url: "https://tpo.app/campus/wipro-da-2026",
    avatar: "W",
    avatarBg: "from-blue-500 to-blue-700",
  },
  {
    id: 4,
    company: "Accenture India",
    role: "Business Analyst",
    status: "Active",
    createdOn: "Created (5) : Mar 28, 2026",
    responses: 78,
    url: "https://tpo.app/campus/accenture-ba-2026",
    avatar: "A",
    avatarBg: "from-cyan-500 to-cyan-700",
  },
  {
    id: 5,
    company: "Tata Consultancy Services",
    role: "Frontend Developer",
    status: "Active",
    createdOn: "Created (5) : Feb 01, 2026",
    responses: 95,
    url: "https://tpo.app/campus/tcs-fe-2026",
    avatar: "T",
    avatarBg: "from-teal-500 to-teal-700",
  },
];

// ─── My Created Links Modal ───────────────────────────────────────────────────

function MyCreatedLinksModal({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden"
        style={{ maxHeight: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              View and share your previously generated campus drive links.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition ml-4 flex-shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 flex gap-4 border-b border-gray-100">
          {["All", "Active", "Expired"].map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`pb-3 text-sm font-semibold border-b-2 transition ${
                activeTab === i
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 190px)" }}>
          {MOCK_CREATED_LINKS.map((link) => (
            <div
              key={link.id}
              className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition"
            >
              {/* Top row */}
              <div className="flex items-center gap-3 mb-1">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${link.avatarBg} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {link.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900 text-sm">{link.company}</span>
                    <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                    <span className="text-xs text-green-600 font-medium">{link.status}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {link.role} · {link.createdOn}
                  </div>
                </div>
                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => navigator.clipboard?.writeText(link.url)}
                    className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                  >
                    <Copy size={12} /> Copy Link
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
                    style={{ background: "linear-gradient(135deg,#2563eb,#9333ea)" }}
                  >
                    <ExternalLink size={12} /> Manage Link
                  </button>
                </div>
              </div>
              {/* URL */}
              <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{link.url}</div>
              {/* Responses */}
              <div className="ml-12 mt-0.5 text-[11px] text-gray-500">
                <span className="font-semibold text-blue-600">{link.responses}</span> responses
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Showing {MOCK_CREATED_LINKS.length} of {MOCK_CREATED_LINKS.length} links
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── College Detail Modal ─────────────────────────────────────────────────────

function CollegeDetailModal({ row, onClose }: { row: CollegeResponse; onClose: () => void }) {
  const s = STATUS_CONFIG[row.status];
  const stageConf = DRIVE_STAGE_CONFIG[row.driveStage];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header banner */}
        <div className="relative px-6 pt-5 pb-6" style={{ background: `linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)` }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
            <X size={14} className="text-white" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl border-4 border-white shadow-lg flex items-center justify-center overflow-hidden bg-white shrink-0 relative">
              <img
                src={`https://www.google.com/s2/favicons?domain=${row.website.replace(/^www\./, "")}&sz=128`}
                alt={`${row.college} logo`}
                className="w-full h-full object-contain p-1 bg-white"
                onError={(e) => {
                  const t = e.currentTarget;
                  t.style.display = "none";
                  (t.nextElementSibling as HTMLElement)!.style.display = "flex";
                }}
              />
              <span className="absolute inset-0 hidden items-center justify-center text-white font-bold" style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 45%)` }}>
                <GraduationCap size={28} />
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-white font-bold text-2xl leading-tight truncate drop-shadow">{row.college}</div>
              <div className="flex items-center gap-1.5 text-white/85 text-xs mt-1.5">
                <MapPin size={11} /> {row.location}
                <span className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium ml-1">NAAC {row.naac}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 px-6 pb-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: s.bg, color: s.color }}>
              {s.icon} {row.status}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: stageConf.bg, color: stageConf.color }}>
              {row.driveStage}
            </span>
            <div className="ml-auto flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Established", value: row.established },
              { label: "Total Faculty", value: row.totalFaculty },
              { label: "Avg Package", value: row.avgPackage },
              { label: "Total Students", value: row.studentsCount },
              { label: "Eligible Students", value: row.eligibleCount },
              { label: "Eligible %", value: `${Math.round((row.eligibleCount / row.studentsCount) * 100)}%` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3 border border-border">
                <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">{label}</div>
                <div className="text-sm font-bold text-foreground">{value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border-2 overflow-hidden mb-5" style={{ borderColor: "#0d9488" }}>
            <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#0d9488" }}>
              <Users size={13} className="text-white" />
              <span className="text-white text-xs font-semibold tracking-wide uppercase">TPO Contact Details</span>
            </div>
            <div className="grid grid-cols-3 gap-0 bg-teal-50">
              {[
                { icon: <Users size={13} />, label: "Name", value: row.tpoName },
                { icon: <Mail size={13} />, label: "Email", value: row.tpoEmail },
                { icon: <Phone size={13} />, label: "Phone", value: row.tpoPhone },
              ].map(({ icon, label, value }) => (
                <div key={label} className="px-4 py-3 border-r border-teal-200 last:border-r-0">
                  <div className="flex items-center gap-1.5 text-teal-700 text-[10px] font-semibold uppercase mb-1">
                    <span style={{ color: "#0d9488" }}>{icon}</span>{label}
                  </div>
                  <div className="text-xs font-semibold text-teal-900">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <a href={`https://${row.website}`} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium">
              <ExternalLink size={13} /> {row.website}
            </a>
            <div className="flex gap-2">
              <a href={`mailto:${row.tpoEmail}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-teal-300 text-teal-700 bg-teal-50 text-xs font-semibold hover:bg-teal-100 transition-all">
                <Mail size={13} /> Send Email
              </a>
              <a href={`tel:${row.tpoPhone}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-all"
                style={{ background: "#2563eb" }}>
                <Phone size={13} /> Call TPO
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Drive Link Responses Page ────────────────────────────────────────────────

interface CreatedDriveEntry {
  id: string;
  name: string;
  role: string;
  date: string;
  mode: string;
}

function DriveResponsesPage({ onCreateDrive, createdDrives = [] }: { onCreateDrive: () => void; createdDrives?: CreatedDriveEntry[] }) {
  const allDrives = useMemo(() => [...createdDrives, ...MOCK_DRIVES], [createdDrives]);
  const [selectedDrive, setSelectedDrive] = useState<typeof MOCK_DRIVES[0]>(() => (createdDrives[0] || MOCK_DRIVES[0]));
  const [activeTab, setActiveTab] = useState<"All" | ResponseStatus>("All");
  const [driveStageFilter, setDriveStageFilter] = useState<DriveStage>("All Statuses");
  const [stageDropdownOpen, setStageDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [driveDropdown, setDriveDropdown] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [detailRow, setDetailRow] = useState<CollegeResponse | null>(null);
  const [contactRow, setContactRow] = useState<{ row: CollegeResponse; type: "email" | "phone" } | null>(null);

  const filtered = useMemo(() => {
    return MOCK_RESPONSES.filter((r) => {
      const matchTab = activeTab === "All" || r.status === activeTab;
      const matchStage = driveStageFilter === "All Statuses" || r.driveStage === driveStageFilter;
      const matchSearch = r.college.toLowerCase().includes(search.toLowerCase()) ||
        r.tpoName.toLowerCase().includes(search.toLowerCase());
      return matchTab && matchStage && matchSearch;
    });
  }, [activeTab, driveStageFilter, search]);

  const counts = useMemo(() => ({
    total: MOCK_RESPONSES.length,
    confirmed: MOCK_RESPONSES.filter(r => r.status === "Confirmed").length,
    shortlisted: MOCK_RESPONSES.filter(r => r.status === "Shortlisted").length,
    pending: MOCK_RESPONSES.filter(r => r.status === "Pending").length,
    rejected: MOCK_RESPONSES.filter(r => r.status === "Rejected").length,
  }), []);

  const tabs: Array<"All" | ResponseStatus> = ["All", "Shortlisted", "Confirmed", "Pending", "Rejected", "Withdrawn"];

  return (
    <div className="px-10 py-5 space-y-5">
      {detailRow && <CollegeDetailModal row={detailRow} onClose={() => setDetailRow(null)} />}

      {contactRow && (
        <div className="fixed bottom-6 right-6 z-40 bg-white rounded-2xl shadow-2xl border-2 w-72 overflow-hidden"
          style={{ borderColor: "#0d9488" }}>
          <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "#0d9488" }}>
            <div className="flex items-center gap-2 text-white text-xs font-semibold">
              {contactRow.type === "email" ? <Mail size={13} /> : <Phone size={13} />}
              {contactRow.type === "email" ? "Email TPO" : "Call TPO"}
            </div>
            <button onClick={() => setContactRow(null)}><X size={13} className="text-white/80 hover:text-white" /></button>
          </div>
          <div className="p-4 bg-teal-50">
            <div className="text-xs font-bold text-teal-900 mb-0.5">{contactRow.row.tpoName}</div>
            <div className="text-xs text-teal-700 mb-1">{contactRow.row.college}</div>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex-1 px-3 py-2 rounded-lg bg-white border border-teal-200 text-xs font-semibold text-teal-800">
                {contactRow.type === "email" ? contactRow.row.tpoEmail : contactRow.row.tpoPhone}
              </div>
              <a href={contactRow.type === "email" ? `mailto:${contactRow.row.tpoEmail}` : `tel:${contactRow.row.tpoPhone}`}
                className="px-3 py-2 rounded-lg text-white text-xs font-semibold flex items-center gap-1"
                style={{ background: "#0d9488" }}>
                {contactRow.type === "email" ? <Mail size={12} /> : <Phone size={12} />}
                {contactRow.type === "email" ? "Open" : "Dial"}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl font-extrabold text-foreground tracking-tight">{selectedDrive.name.split("–")[0]?.trim() || selectedDrive.name} <span className="italic font-light text-2xl text-muted-foreground">2026</span></h1>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">All India · {counts.total > 0 ? `${allDrives.length} Requirement${allDrives.length !== 1 ? "s" : ""}` : "1 Requirement"} · Deadline {selectedDrive.date}</p>
        </div>
        <button
          onClick={onCreateDrive}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-lg hover:opacity-90 transition-all"
          style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}
        >
          <Plus size={15} /> + New Drive Link
        </button>
      </div>

      <div className="relative" onClick={() => { setStageDropdownOpen(false); }}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">VIEW BY:</span>
          <button onClick={() => { setDriveDropdown(!driveDropdown); }} className="flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs font-semibold transition-all" style={{ borderColor: "#2563eb", color: "#2563eb", background: "#eff6ff" }}>
            All Roles <ChevronDown size={12} className={driveDropdown ? "rotate-180 transition-transform" : "transition-transform"} />
          </button>
          {allDrives.map((d) => (
            <button key={d.id} onClick={() => { setSelectedDrive(d); setDriveDropdown(false); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${selectedDrive.id === d.id ? "border-blue-300 bg-blue-50 text-blue-700" : "border-border text-muted-foreground hover:border-blue-200"}`}>
              {d.name.split("–")[0]?.trim().split(" ").slice(0, 2).join(" ") || d.name.slice(0, 12)}
              {selectedDrive.id === d.id && <Check size={10} />}
            </button>
          ))}
        </div>
        {driveDropdown && (
          <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-border shadow-lg z-20 w-96">
            {allDrives.map((d) => (
              <button
                key={d.id}
                onClick={() => { setSelectedDrive(d); setDriveDropdown(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all first:rounded-t-xl last:rounded-b-xl ${selectedDrive.id === d.id ? "bg-blue-50" : ""}`}
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
                  <Target size={13} style={{ color: "#2563eb" }} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-foreground">{d.name}</div>
                  <div className="text-[11px] text-muted-foreground">{d.role} · {d.mode}</div>
                </div>
                {selectedDrive.id === d.id && <Check size={14} className="ml-auto" style={{ color: "#2563eb" }} />}
              </button>
            ))}
          </div>
        )}
      </div>
<div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Responses", value: counts.total, icon: Inbox, color: "#2563eb", borderColor: "#2563eb", bg: "#dbeafe", delta: "+8 today", spark: KPI_SPARKLINES.total, subLabel: "colleges responded" },
          { label: "Strong Matches", value: counts.shortlisted, icon: Star, color: "#16a34a", borderColor: "#16a34a", bg: "#dcfce7", delta: "score 80+", spark: KPI_SPARKLINES.shortlisted, subLabel: "score 80+" },
          { label: "This Week", value: counts.confirmed, icon: CheckCircle2, color: "#d97706", borderColor: "#d97706", bg: "#fef3c7", delta: "new responses", spark: KPI_SPARKLINES.confirmed, subLabel: "new responses" },
          { label: "Drives Confirmed", value: counts.rejected, icon: Clock, color: "#6b7280", borderColor: "#6b7280", bg: "#f3f4f6", delta: "date locked", spark: KPI_SPARKLINES.pending, subLabel: "date locked" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-border shadow-sm overflow-hidden" style={{ borderTopWidth: 3, borderTopColor: stat.borderColor }}>
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                  <stat.icon size={18} style={{ color: stat.color }} />
                </div>
                <div className="w-20 h-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stat.spark}>
                      <Line type="monotone" dataKey="v" stroke={stat.color} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-0.5">{stat.value}</div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">{stat.subLabel}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_280px] gap-4">
        <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-foreground">Response Activity</div>
              <div className="text-xs text-muted-foreground">Colleges responding over time</div>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
              <TrendingUp size={12} /> +31% this week
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={CHART_DATA} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }} cursor={{ fill: "#eff6ff" }} />
              <Bar dataKey="responses" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-5 border border-border shadow-sm">
          <div className="text-sm font-semibold text-foreground mb-1">Branch Distribution</div>
          <div className="text-xs text-muted-foreground mb-3">Eligible students by branch</div>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={BRANCH_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
                {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {BRANCH_DATA.map((b, i) => (
              <div key={b.name} className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-muted-foreground">{b.name}</span>
                </div>
                <span className="font-semibold text-foreground">{b.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="px-5 pt-5 pb-3 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-foreground">College Responses</div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search colleges..."
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-border text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-44"
                />
              </div>
              <div className="relative">
                <button
                  onClick={() => setStageDropdownOpen(!stageDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
                  style={driveStageFilter !== "All Statuses"
                    ? { borderColor: "#2563eb", background: "#dbeafe", color: "#2563eb" }
                    : { borderColor: "#e5e7eb", color: "#6b7280" }}
                >
                  {driveStageFilter} <ChevronDown size={11} className={stageDropdownOpen ? "rotate-180" : ""} />
                </button>
                {stageDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-border shadow-xl z-30 w-48 py-1 overflow-hidden">
                    {DRIVE_STAGES.map((stage) => (
                      <button key={stage} onClick={() => { setDriveStageFilter(stage); setStageDropdownOpen(false); }}
                        className={`w-full flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 transition-all ${driveStageFilter === stage ? "font-semibold" : ""}`}>
                        <span>{stage}</span>
                        {stage !== "All Statuses" && (
                          <span className="w-2 h-2 rounded-full" style={{ background: DRIVE_STAGE_CONFIG[stage].color }} />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-blue-300 hover:text-blue-600 transition-all">
                <Download size={12} /> Export All
              </button>
            </div>
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {["Strong Matches", "Partial Matches", "Long Shots", "Shortlisted", "Confirmed", "All"].map((tab) => {
              const tabKey = tab === "Strong Matches" ? "Confirmed" : tab === "Partial Matches" ? "Shortlisted" : tab === "Long Shots" ? "Pending" : tab === "All" ? "All" : tab as any;
              const isActive = activeTab === tabKey;
              const count = tabKey === "All" ? counts.total : MOCK_RESPONSES.filter(r => r.status === tabKey).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tabKey)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${isActive ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
              <Inbox size={24} style={{ color: "#2563eb" }} />
            </div>
            <div className="text-sm font-semibold text-foreground mb-1">No colleges in this category</div>
            <div className="text-xs text-muted-foreground">Try adjusting your filters or search query</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-gray-50/60">
                  {["College", "TPO Contact", "Students", "Eligible", "Responded On", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => {
                  const s = STATUS_CONFIG[row.status];
                  const expanded = expandedRow === row.id;
                  return (
                    <>
                      <tr
                        key={row.id}
                        onClick={() => setExpandedRow(expanded ? null : row.id)}
                        className="border-b border-border hover:bg-blue-50/30 cursor-pointer transition-all"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
                              style={{ background: `hsl(${row.college.charCodeAt(0) * 7 % 360}, 60%, 55%)` }}>
                              {row.college.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-foreground text-xs">{row.college}</div>
                              <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
                                <MapPin size={9} /> {row.location}
                                <span className="ml-1 px-1 py-0.5 rounded bg-gray-100 font-medium">NAAC {row.naac}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-foreground">{row.tpoName}</div>
                          <div className="text-[10px] text-muted-foreground mt-0.5">{row.tpoEmail}</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-foreground">{row.studentsCount}</div>
                          <div className="text-[10px] text-muted-foreground">total</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-foreground">{row.eligibleCount}</div>
                          <div className="w-20 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#2563eb" }} />
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-muted-foreground">{row.respondedOn}</td>
                        <td className="px-5 py-3.5">
                          <span className="flex items-center gap-1 w-fit px-2 py-1 rounded-full text-[11px] font-medium"
                            style={{ background: s.bg, color: s.color }}>
                            {s.icon} {row.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center gap-1">
                            <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "email" ? null : { row, type: "email" })}
                              className="p-1.5 rounded-lg transition-all" title="Email TPO"
                              style={{ background: contactRow?.row.id === row.id && contactRow.type === "email" ? "#ccfbf1" : "", color: "#0d9488" }}>
                              <Mail size={13} />
                            </button>
                            <button onClick={() => setContactRow(contactRow?.row.id === row.id && contactRow.type === "phone" ? null : { row, type: "phone" })}
                              className="p-1.5 rounded-lg transition-all" title="Call TPO"
                              style={{ background: contactRow?.row.id === row.id && contactRow.type === "phone" ? "#ccfbf1" : "", color: "#0d9488" }}>
                              <Phone size={13} />
                            </button>
                            <button onClick={() => setDetailRow(row)}
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-all" title="View College Profile">
                              <ExternalLink size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expanded && (
                        <tr key={`${row.id}-exp`}>
                          <td colSpan={7} className="px-0 py-0">
                            <div className="border-b-2 border-teal-200" style={{ background: "linear-gradient(to right, #f0fdfa, #e6fffa)" }}>
                              <div className="flex items-center gap-2 px-5 py-2 border-b border-teal-100" style={{ background: "#0d9488" }}>
                                <Users size={11} className="text-white" />
                                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Additional Details — {row.college}</span>
                              </div>
                              <div className="px-5 py-4 grid grid-cols-5 gap-4 items-center">
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>TPO Phone</div>
                                  <div className="text-xs font-semibold flex items-center gap-1.5 text-teal-900">
                                    <Phone size={11} style={{ color: "#0d9488" }} /> {row.tpoPhone}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Eligible %</div>
                                  <div className="text-xs font-semibold text-teal-900">{Math.round((row.eligibleCount / row.studentsCount) * 100)}% of total</div>
                                  <div className="w-24 h-1.5 rounded-full mt-1.5 overflow-hidden bg-teal-100">
                                    <div className="h-full rounded-full" style={{ width: `${(row.eligibleCount / row.studentsCount) * 100}%`, background: "#0d9488" }} />
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Drive Stage</div>
                                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                    style={{ background: DRIVE_STAGE_CONFIG[row.driveStage].bg, color: DRIVE_STAGE_CONFIG[row.driveStage].color }}>
                                    {row.driveStage}
                                  </span>
                                </div>
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>College Rating</div>
                                  <div className="flex gap-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
                                    ))}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {row.status === "Pending" && (
                                    <>
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#2563eb" }}>Shortlist</button>
                                      <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50">Reject</button>
                                    </>
                                  )}
                                  {row.status === "Shortlisted" && (
                                    <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#16a34a" }}>Confirm</button>
                                  )}
                                  <button onClick={() => setDetailRow(row)}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all"
                                    style={{ borderColor: "#0d9488", color: "#0d9488" }}>
                                    <ExternalLink size={11} /> Full Profile
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-5 py-3 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Showing {filtered.length} of {MOCK_RESPONSES.length} colleges</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map(p => (
              <button key={p} className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${p === 1 ? "text-white" : "text-muted-foreground hover:bg-gray-50"}`}
                style={p === 1 ? { background: "#2563eb" } : {}}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ activePage, setActivePage }: { activePage: Page; setActivePage: (v: Page) => void }) {
  const nav = [
    { section: "OVERVIEW", items: [{ id: "dashboard" as Page, icon: LayoutDashboard, label: "Dashboard" }] },
    {
      section: "TALENT SEARCH",
      items: [
        { id: "campus-drive" as Page, icon: Link2, label: "Campus Drive Link" },
        { id: "drive-responses" as Page, icon: FileText, label: "Drive Link Responses" },
        { id: "job-post" as Page, icon: Briefcase, label: "Job Post Link" },
        { id: "job-responses" as Page, icon: MessageSquare, label: "Job Post Responses" },
      ],
    },
    {
      section: "COLLEGE CONNECT",
      items: [
        { id: "outbound" as Page, icon: Building2, label: "College Outbound Links" },
        { id: "profiles" as Page, icon: Users, label: "College Profiles" },
        { id: "hiring-requests" as Page, icon: MessageSquare, label: "Hiring Requests" },
      ],
    },
  ];

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-full relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1e3a8a 0%, #1e3a8a 40%, #1e40af 100%)" }}>
      <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }} />
      <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 70%)" }} />
      <div className="relative px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 ring-1 ring-white/20"
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}>
            <Zap size={18} className="text-white drop-shadow" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight tracking-tight">TPObridge</div>
            <div className="text-white/50 text-[10px]">Campus Placements Platform</div>
          </div>
        </div>
      </div>
      <nav className="relative flex-1 overflow-y-auto py-3 px-2">
        {nav.map((group) => (
          <div key={group.section} className="mb-4">
            <div className="px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40 uppercase mb-1">{group.section}</div>
            {group.items.map((item) => {
              const active = activePage === item.id;
              return (
                <button key={item.id} onClick={() => setActivePage(item.id)}
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all mb-0.5 relative ${active ? "text-white font-medium shadow-lg shadow-blue-900/40" : "text-white/55 hover:text-white hover:bg-white/5 hover:translate-x-0.5"}`}
                  style={active ? { background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)" } : {}}>
                  {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-white/80" />}
                  <item.icon size={15} className={active ? "" : "group-hover:scale-110 transition-transform"} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="relative mx-3 mb-3 rounded-xl p-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.25), rgba(236,72,153,0.15))" }}>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/90 tracking-wider mb-1">
          <Star size={11} className="text-yellow-300" /> PRO TIP
        </div>
        <div className="text-[11px] text-white/70 leading-snug">Launch a drive in &lt;2 min. Use templates from the Messages step.</div>
      </div>
      <div className="relative px-2 pb-4 border-t border-white/10 pt-3">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all mb-1">
          <HelpCircle size={14} /> Need Help? Guides &amp; FAQs
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all">
          <LogOut size={14} /> Logout
        </button>
      </div>
    </aside>
  );
}

// ─── Top Header ──────────────────────────────────────────────────────────────

function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white/80 backdrop-blur-xl border-b border-border relative z-10">
      <div className="flex items-center gap-3">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <span className="font-semibold text-foreground text-sm">Recruiter Portal</span>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
          style={{ background: "linear-gradient(90deg, #2563eb, #9333ea)" }}>EMPLOYER</span>
        <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
          <Award size={12} /> Top 5% recruiter this month
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-200 shadow-sm" style={{ background: "linear-gradient(90deg,#dcfce7,#bbf7d0)", color: "#15803d" }}>
          <Check size={12} strokeWidth={3} /> KYC VERIFIED
        </div>
        <button className="relative p-2 rounded-full hover:bg-muted text-muted-foreground transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-border">
          <div className="text-right">
            <div className="text-xs font-semibold text-foreground">New Recruiter</div>
            <div className="text-[10px] text-muted-foreground">srikanth.anisam@tpobridge.com</div>
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white"
            style={{ background: "linear-gradient(135deg, #2563eb, #9333ea)" }}>S</div>
        </div>
      </div>
    </header>
  );
}

// ─── Hero Stats Banner ───────────────────────────────────────────────────────

function HeroStatsBanner() {
  const stats = [
    { label: "Active Drives", value: "12", delta: "+3 this week", icon: Target, from: "#2563eb", to: "#3b82f6" },
    { label: "Applicants", value: "1,284", delta: "+182 today", icon: Users, from: "#9333ea", to: "#3b82f6" },
    { label: "Offers Made", value: "96", delta: "+11 this week", icon: Award, from: "#f59e0b", to: "#ef4444" },
    { label: "Success Rate", value: "87%", delta: "▲ 4.2%", icon: TrendingUp, from: "#10b981", to: "#06b6d4" },
  ];
  return (
    <div className="relative mx-6 mt-5 mb-1 rounded-2xl overflow-hidden border border-white/40 shadow-xl"
      style={{ background: "linear-gradient(120deg,#1e3a8a 0%,#1e3a8a 45%,#1e40af 100%)" }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #2563eb 0%, transparent 40%), radial-gradient(circle at 80% 60%, #9333ea 0%, transparent 45%)" }} />
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="relative px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/90 text-[11px] font-semibold tracking-wide mb-2">
            <Zap size={11} className="text-yellow-300" /> RECRUITER DASHBOARD
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight">Hire smarter from 500+ campuses</h1>
          <p className="text-white/70 text-sm mt-1">Launch drives, manage TPO conversations, and track every offer — all in one place.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:min-w-[560px]">
          {stats.map((s) => (
            <div key={s.label} className="group relative rounded-xl p-3 bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 transition-all hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-1.5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})` }}>
                  <s.icon size={15} className="text-white" />
                </div>
                <span className="text-[10px] text-white/70 font-medium">{s.delta}</span>
              </div>
              <div className="text-white text-xl font-bold leading-none">{s.value}</div>
              <div className="text-white/60 text-[11px] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step Progress Bar ────────────────────────────────────────────────────────

function StepBar({ step }: { step: Step }) {
  const steps = [
    { n: 1, label: "Drive Details" },
    { n: 2, label: "Requirements" },
    { n: 3, label: "Messages" },
    { n: 4, label: "Drive Summary" },
  ];
  return (
    <div className="flex items-center w-full bg-white rounded-xl border border-border px-6 py-3 shadow-sm">
      {steps.map((s, i) => {
        const done = step > s.n;
        const active = step === s.n;
        return (
          <div key={s.n} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border-2 transition-all ${
                  done ? "border-green-500 bg-green-500 text-white"
                  : active ? "text-white border-transparent"
                  : "border-gray-300 bg-white text-gray-400"
                }`}
                style={active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
              >
                {done ? <Check size={11} strokeWidth={3} /> : s.n}
              </span>
              <span className={`text-sm whitespace-nowrap ${done ? "text-green-600 font-medium" : active ? "text-gray-900 font-semibold" : "text-gray-400 font-medium"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px mx-3 min-w-[20px]" style={{ background: done ? "#22c55e" : "#e5e7eb" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Live Preview Panel (Steps 2 & 3 only) ───────────────────────────────────

function LivePreview({ step, drive, requirements }: { step: Step; drive: DriveDetails; requirements: Requirement[] }) {
  const req = requirements[0];
  if (step === 2) {
    return (
      <div className="w-64 flex-shrink-0">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs font-semibold text-foreground">Live Preview</span>
          </div>
          <div className="text-[10px] text-muted-foreground mb-2">THIS IS HOW TPOs WILL SEE IT</div>
          <div className="bg-gray-50 rounded-lg p-3 border border-border">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-6 h-6 rounded bg-gray-200" />
              <div>
                <div className="text-xs font-semibold">{req?.roleTitle || "Software Engineer"}</div>
                <div className="flex gap-1 mt-0.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-100 text-blue-700">{req?.employmentType || "Full-time"}</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] text-muted-foreground border border-border">{req?.yearOfPassing[0] || "2026"}</span>
                </div>
              </div>
            </div>
            <div className="space-y-1 text-[10px]">
              {[["Job Type", req?.employmentType || "Full-time"], ["CTC / Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"]].map(([label, val]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 pt-2 border-t border-border">
              <div className="text-[9px] text-muted-foreground mb-1">Eligible Branches ({req?.eligibleBranches.length || 4})</div>
              <div className="flex flex-wrap gap-1">
                {(req?.eligibleBranches || ["CSE", "IT", "ECE", "Mechanical"]).slice(0, 4).map(b => (
                  <span key={b} className="flex items-center gap-1 text-[9px] text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />{b}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 p-2 rounded-lg" style={{ background: "#dbeafe" }}>
            <div className="text-[10px] font-semibold" style={{ color: "#2563eb" }}>COLLEGES MATCHING CRITERIA</div>
            <div className="text-2xl font-bold mt-1" style={{ color: "#2563eb" }}>245 <span className="text-sm font-normal">(estimated)</span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="w-64 flex-shrink-0 space-y-3">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs font-semibold text-foreground">Live Preview</span>
          </div>
          <div className="text-[10px] text-muted-foreground mb-2">WHAT TPOs WILL SEE</div>
          <div className="bg-gray-50 rounded-lg p-3 border border-border text-[10px] space-y-1.5">
            <div className="font-semibold text-xs">TPObridge</div>
            <div className="text-muted-foreground">We are excited to announce our hiring drive for {req?.roleTitle || "Software Engineer"}...</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
          <div className="text-xs font-semibold mb-3">Drive Summary</div>
          {[["Company", drive.companyName || "TPObridge"], ["Role", req?.roleTitle || "Software Engineer"], ["CTC/Stipend", req?.ctcStipend ? `₹${req.ctcStipend} LPA` : "₹4.5 LPA"], ["Openings", req?.candidatesNeeded || "50"], ["Eligible Colleges (Est.)", "245"], ["Response Deadline", drive.responseDeadline || "25 June 2026"]].map(([label, val]) => (
            <div key={label} className="flex justify-between text-[10px] py-0.5">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium">{val}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // Step 1: no side panel (removed)
  return null;
}

// ─── Step 1: Drive Details ────────────────────────────────────────────────────

function Step1({ drive, setDrive, submitted }: { drive: DriveDetails; setDrive: (d: DriveDetails) => void; submitted?: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const update = (key: keyof DriveDetails, val: string | null) => setDrive({ ...drive, [key]: val });
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => update("logo", reader.result as string);
    reader.readAsDataURL(file);
  };
  const err = (field: string) => submitted && !field ? (
    <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      This field is required
    </p>
  ) : null;
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
            <Building2 size={12} />
          </div>
          <h3 className="font-semibold text-foreground">Company & Drive Information</h3>
        </div>
       <div className="grid grid-cols-[160px_1fr] gap-5">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Logo</label>
            <div onClick={() => fileRef.current?.click()}
              className="w-full h-[100px] border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
              {drive.logo ? (
                <img src={drive.logo} className="w-full h-full object-contain rounded-xl p-2" alt="logo" />
              ) : (
                <>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center mb-1" style={{ background: "#dbeafe" }}>
                    <Upload size={13} style={{ color: "#2563eb" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground text-center leading-relaxed">Upload Logo<br />PNG / JPG · Square<br /><span className="text-[9px] text-blue-400 font-medium">Recommended: 200×200 px</span></span>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Company Name</label>
              <input value={drive.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Company Pending"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Name <span className="text-red-500">*</span></label>
              <input value={drive.driveName} onChange={(e) => update("driveName", e.target.value)} placeholder="Enter drive name"
                className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !drive.driveName ? "border-red-400 ring-1 ring-red-300" : "border-border"}`} />
              {err(drive.driveName)}
            </div>
          </div>
        </div>
        <div className="mt-5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1">
            Company Description <span className="text-[10px] text-muted-foreground font-normal">(will be pre-filled for future drives)</span>
          </label>
          <textarea value={drive.companyDescription} onChange={(e) => update("companyDescription", e.target.value)} rows={3}
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
          </div>
          <h3 className="font-semibold text-foreground">Location & Mode</h3>
        </div>
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Drive Mode <span className="text-red-500">*</span></label>
        <div className="flex flex-wrap gap-3 mb-1">
          {(["On-campus", "Virtual", "Hybrid"] as DriveMode[]).map((m) => (
            <button key={m} onClick={() => update("driveMode", m)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all text-center ${drive.driveMode === m ? "text-white shadow-md" : "bg-white border border-border text-muted-foreground hover:border-blue-300"}`}
              style={drive.driveMode === m ? { background: "#2563eb" } : {}}>
              {m}
            </button>
          ))}
        </div>
        {submitted && !drive.driveMode && (
          <p className="text-[11px] text-red-500 font-medium mb-3 flex items-center gap-1">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Please select a drive mode
          </p>
        )}
        <div className="mb-5" />
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Response Deadline <span className="text-red-500">*</span></label>
        <div className="relative w-52">
          <input type="date" value={drive.responseDeadline} onChange={(e) => update("responseDeadline", e.target.value)}
            className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !drive.responseDeadline ? "border-red-400 ring-1 ring-red-300" : "border-border"}`} />
          {submitted && !drive.responseDeadline ? (
            <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Please set a response deadline
            </p>
          ) : (
            <p className="text-[10px] text-muted-foreground mt-1">TPO responses will stop being accepted after this date.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Step 2: Requirements ─────────────────────────────────────────────────────

function Step2({ requirements, setRequirements, submitted }: { requirements: Requirement[]; setRequirements: (r: Requirement[]) => void; submitted?: boolean }) {
  const [activeReq, setActiveReq] = useState(0);
  const updateReq = (idx: number, patch: Partial<Requirement>) =>
    setRequirements(requirements.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  const toggleItem = (idx: number, field: "yearOfPassing" | "eligibleBranches" | "degreeTypes", val: string) => {
    const arr = requirements[idx][field];
    updateReq(idx, { [field]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val] });
  };
  const req = requirements[activeReq] || requirements[0];
  const errMsg = (show: boolean, msg: string) => show ? (
    <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      {msg}
    </p>
  ) : null;
  const ctcLabel = req.employmentType === "Internship" ? "Stipend" : "CTC";
  const ctcPlaceholder = req.employmentType === "Internship" ? "e.g. 15000 per month" : "e.g. 450000 per year";
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        {requirements.map((r, i) => (
          <button key={r.id} onClick={() => setActiveReq(i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${activeReq === i ? "border-blue-300 bg-blue-50 text-blue-700" : "border-border bg-white text-muted-foreground hover:border-blue-200"}`}>
            Requirement #{i + 1}
            {r.roleTitle && <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "#dbeafe", color: "#2563eb" }}>{r.roleTitle}</span>}
          </button>
        ))}
        <button onClick={() => { setRequirements([...requirements, defaultRequirement()]); setActiveReq(requirements.length); }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-dashed border-border text-muted-foreground hover:border-blue-400 hover:text-blue-600 transition-all">
          <Plus size={13} /> Add Role
        </button>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Briefcase size={12} /></div>
          <h3 className="font-semibold">Role Details</h3>
        </div>
        <div className="grid grid-cols-2 gap-5 mb-5">
        <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Role / Job Title <span className="text-red-500">*</span></label>
            <input value={req.roleTitle} onChange={(e) => updateReq(activeReq, { roleTitle: e.target.value })} placeholder="e.g. Software Engineer"
              className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !req.roleTitle ? "border-red-400 ring-1 ring-red-300" : "border-border"}`} />
            {errMsg(!!(submitted && !req.roleTitle), "Role title is required")}
          </div> 
         <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Employment Type <span className="text-red-500">*</span></label>
            <div className="flex gap-2">
              {(["Full-time", "Internship"] as EmploymentType[]).map((t) => (
                <button key={t} onClick={() => updateReq(activeReq, { employmentType: t })}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${req.employmentType === t ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
                  style={req.employmentType === t ? { background: "#2563eb" } : {}}>{t}</button>
              ))}
            </div>
            {errMsg(!!(submitted && !req.employmentType), "Please select an employment type")}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{ctcLabel} <span className="text-red-500">*</span></label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">₹</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={req.ctcStipend}
                onChange={(e) => updateReq(activeReq, { ctcStipend: e.target.value.replace(/[^0-9]/g, "") })}
                placeholder={ctcPlaceholder}
                className={`w-full pl-7 pr-3 py-2.5 rounded-lg border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !req.ctcStipend ? "border-red-400 ring-1 ring-red-300" : "border-border"}`}
              />
            </div>
            {errMsg(!!(submitted && !req.ctcStipend), `${ctcLabel} is required`)}
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Candidates Needed <span className="text-red-500">*</span></label>
            <input
              type="number"
              inputMode="numeric"
              min="1"
              value={req.candidatesNeeded}
              onChange={(e) => updateReq(activeReq, { candidatesNeeded: e.target.value.replace(/[^0-9]/g, "") })}
              placeholder="e.g. 50"
              className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !req.candidatesNeeded ? "border-red-400 ring-1 ring-red-300" : "border-border"}`}
            />
            {errMsg(!!(submitted && !req.candidatesNeeded), "Number of candidates is required")}
          </div>
        </div>
        
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Users size={12} /></div>
          <h3 className="font-semibold">Eligibility Criteria</h3>
        </div>
        <div className="mb-5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Year of Passing (YOP) <span className="text-red-400">*</span></label>
          <div className="flex flex-wrap gap-2">
            {PASSING_YEARS.map((y) => (
              <button key={y} onClick={() => toggleItem(activeReq, "yearOfPassing", y)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${req.yearOfPassing.includes(y) ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-blue-300"}`}
                style={req.yearOfPassing.includes(y) ? { background: "#2563eb" } : {}}>{y}</button>
            ))}
          </div>
           {errMsg(!!(submitted && req.yearOfPassing.length === 0), "Select at least one year of passing")}
        </div>
        <div className="mb-5">
<label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Eligible Branches <span className="text-red-500">*</span></label>
          <div className="flex flex-wrap gap-2">
            {req.eligibleBranches.map((b) => (
              <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
                {b}<button onClick={() => toggleItem(activeReq, "eligibleBranches", b)}><X size={10} strokeWidth={3} /></button>
              </span>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
                <Plus size={11} /> Add Branches
              </button>
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
                {ALL_BRANCHES.filter(b => !req.eligibleBranches.includes(b)).map(b => (
                  <button key={b} onClick={() => toggleItem(activeReq, "eligibleBranches", b)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{b}</button>
                ))}
              </div>
            </div>
          </div>
          {errMsg(!!(submitted && req.eligibleBranches.length === 0), "Select at least one eligible branch")}
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Degree Type <span className="text-red-500">*</span></label>
          <div className="flex flex-wrap gap-2">
            {req.degreeTypes.map((d) => (
              <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
                {d}<button onClick={() => toggleItem(activeReq, "degreeTypes", d)}><X size={10} strokeWidth={3} /></button>
              </span>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-border text-muted-foreground hover:border-blue-400">
                <Plus size={11} /> Add Degree Type
              </button>
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-border shadow-lg p-2 z-10 hidden group-focus-within:block">
                {ALL_DEGREES.filter(d => !req.degreeTypes.includes(d)).map(d => (
                  <button key={d} onClick={() => toggleItem(activeReq, "degreeTypes", d)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{d}</button>
                ))}
              </div>
           </div>
          </div>
          {errMsg(!!(submitted && req.degreeTypes.length === 0), "Select at least one degree type")}
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
          <h3 className="font-semibold">Academic Requirements</h3>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[{ label: "Min CGPA", field: "minCGPA" as const }, { label: "Backlogs", field: "backlogs" as const }, { label: "Year Gap Policy", field: "yearGapPolicy" as const }].map(({ label, field }) => (
            <div key={field}>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
              <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
                {["No bar", "Allowed", "Not Allowed", "6.0", "6.5", "7.0", "7.5", "8.0"].map((opt) => <option key={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Min 10th %", field: "min10th" as const }, { label: "Min 12th %", field: "min12th" as const }, { label: "Min Diploma %", field: "minDiploma" as const }].map(({ label, field }) => (
            <div key={field}>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">{label}</label>
              <select value={req[field]} onChange={(e) => updateReq(activeReq, { [field]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-blue-300">
                {["No bar", "50%", "55%", "60%", "65%", "70%", "75%", "80%"].map((opt) => <option key={opt}>{opt}</option>)}
              </select>
           </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
          <h3 className="font-semibold">Additional Details</h3>
        </div>
        <div className="grid grid-cols-2 gap-5 mb-5">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Job Description (2–3 lines)</label>
            <textarea
              value={req.jobDescription}
              onChange={(e) => updateReq(activeReq, { jobDescription: e.target.value })}
              placeholder="Brief role description..."
              rows={3}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">Upload JD File (PDF, DOC, DOCX)</label>
            <label className="w-full h-[88px] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
              <Upload size={14} style={{ color: "#2563eb" }} />
              <span className="text-xs mt-1" style={{ color: "#2563eb" }}>
                {req.jdFileName ? req.jdFileName : "Choose file or drag and drop"}
              </span>
              <span className="text-[10px] text-muted-foreground mt-0.5">Max size 10 MB</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => updateReq(activeReq, { jdFileName: e.target.files?.[0]?.name || null })}
              />
            </label>
          </div>
        </div>
        </div>
    </div>
  );
}

// ─── Step 3: Messages ─────────────────────────────────────────────────────────

// ─── Step 3: Messages ─────────────────────────────────────────────────────────

type MessageKey = "preForm" | "postSubmission" | "whatNext";
interface Messages { preForm: string; postSubmission: string; whatNext: string; }

function Step3({ messages, setMessages, drive, req }: {
  messages: Messages;
  setMessages: (m: Messages) => void;
  drive: DriveDetails;
  req: Requirement;
}) {
  const [editingMsg, setEditingMsg] = useState<MessageKey | null>(null);
  const [tones, setTones] = useState<Record<MessageKey, string>>({
    preForm: "Professional", postSubmission: "Professional", whatNext: "Professional",
  });

  const companyName = drive.companyName || "Company Pending";
  const driveName = drive.driveName || "jhfwejk";
  const roleName = req.roleTitle || "Software Engineer";
  const deadline = drive.responseDeadline || "2026-06-24";

  const defaultMessages: Record<MessageKey, string> = {
    preForm: `Dear <College Name>,\n\nWe are excited to announce our hiring drive for ${roleName}. We are looking for talented and passionate students from your esteemed institution to join ${companyName} and be a part of our growth journey.\n\nPlease fill out the interest form to help us know more about your college and student strength.`,
    postSubmission: `Thank you, <TPO Name>!\n\nWe've received your submission for ${driveName}. Our team will review it within 48 hours and get back to you shortly.`,
    whatNext: `Our team will review all responses by ${deadline}.\n\nShortlisted colleges will receive an email with drive dates and further details.\n\nFor queries, reach out to us at support@${companyName.toLowerCase().replace(/\s+/g, "")}.com`,
  };

  const getValue = (key: MessageKey) => messages[key] || defaultMessages[key];

  const msgDefs = [
    { key: "preForm" as MessageKey, num: 1, label: "Pre-Form Introduction Message", subtitle: "Shown before TPO fills the form" },
    { key: "postSubmission" as MessageKey, num: 2, label: "Post-Submission Confirmation Message", subtitle: "Shown after TPO submits the form" },
    { key: "whatNext" as MessageKey, num: 3, label: "What Happens Next", subtitle: "Shown to set expectations for the next steps" },
  ];

  const TONES = ["Professional", "Friendly", "Urgent"];

  const timelineSteps = [
    { label: "Pre-Form\nIntroduction", active: true },
    { label: "Form\nSubmission", active: false },
    { label: "Drive\nConfirmation", active: false },
    { label: "Shortlisting &\nEmailing", active: false },
    { label: "Drive\nInvitation", active: false },
  ];

  return (
    <div className="space-y-4">
      {/* Message Timeline Card */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-5">
        <div className="text-sm font-semibold text-gray-900 mb-4">Message Timeline</div>
        <div className="flex items-start gap-0">
          {timelineSteps.map((t, i) => (
            <div key={i} className="flex items-start flex-1 last:flex-none">
              <div className="flex flex-col items-center flex-shrink-0">
                {/* Circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
                    t.active ? "border-transparent" : "border-gray-200 bg-white"
                  }`}
                  style={t.active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
                >
                  {t.active ? (
                    <Check size={13} className="text-white" strokeWidth={3} />
                  ) : (
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  )}
                </div>
                {/* Label */}
                <div className={`text-[10px] text-center mt-1.5 leading-tight whitespace-pre-line font-medium ${t.active ? "text-gray-800" : "text-gray-400"}`}>
                  {t.label}
                </div>
              </div>
              {/* Connector line */}
              {i < timelineSteps.length - 1 && (
                <div className="flex-1 h-px mt-3.5 mx-1" style={{ background: "#e5e7eb" }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Message Builder */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-5">
        <div className="text-sm font-semibold text-gray-900 mb-1">Message Builder</div>
        <p className="text-xs text-gray-500 mb-5">
          Craft clear and engaging messages for TPOs. Use tokens like{" "}
          <code className="px-1.5 py-0.5 rounded text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-100">
            {"{{college_name}}"}
          </code>{" "}
          for personalization.
        </p>

        <div className="space-y-4">
          {msgDefs.map((msg) => {
            const isEditing = editingMsg === msg.key;
            const charCount = getValue(msg.key).length;

            return (
              <div key={msg.key} className="rounded-xl border border-gray-200 overflow-hidden">
                <div className="grid grid-cols-[240px_1fr] divide-x divide-gray-100">
                  {/* LEFT — number + label + subtitle only */}
                  <div className="px-5 py-5 flex flex-col gap-2">
                    <div className="flex items-start gap-3">
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ background: "#2563eb" }}
                      >
                        {msg.num}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{msg.label}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{msg.subtitle}</div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT — Edit button, message, tone row */}
                  <div className="px-5 py-5 flex flex-col gap-3">
                    {/* Edit button top right */}
                    <div className="flex justify-end">
                      <button
                        onClick={() => setEditingMsg(isEditing ? null : msg.key)}
                        className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
                      >
                        <Edit3 size={12} /> {isEditing ? "Done" : "Edit"}
                      </button>
                    </div>

                    {/* Message content or textarea */}
                    {isEditing ? (
                      <>
                        <textarea
                          value={getValue(msg.key)}
                          onChange={(e) => setMessages({ ...messages, [msg.key]: e.target.value })}
                          rows={5}
                          className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-xs text-gray-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none font-normal"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {["{{college_name}}", "{{tpo_name}}", "{{drive_name}}", "{{response_deadline}}", "{{company_name}}"].map(tok => (
                            <button
                              key={tok}
                              onClick={() => setMessages({ ...messages, [msg.key]: getValue(msg.key) + " " + tok })}
                              className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
                            >
                              {tok}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
                        {getValue(msg.key)}
                      </div>
                    )}

                    {/* Bottom row — tone buttons left, char count right */}
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <div className="flex items-center gap-2">
                        {TONES.map((tone) => {
                          const active = tones[msg.key] === tone;
                          return (
                            <button
                              key={tone}
                              onClick={() => setTones({ ...tones, [msg.key]: tone })}
                              className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                                active
                                  ? "text-white border-transparent"
                                  : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"
                              }`}
                              style={active ? { background: "#2563eb" } : {}}
                            >
                              {tone}
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-[11px] text-gray-400 font-medium">{charCount} / 288</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Step 4: Drive Summary ────────────────────────────────────────────────────

function Step4({ drive, requirements }: { drive: DriveDetails; requirements: Requirement[] }) {
  const [contactName, setContactName] = useState("Rahul Sharma – Talent Acquisition Manager");
  const [contactEmail, setContactEmail] = useState("rahul@company.com");
  const [showContact, setShowContact] = useState(true);
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const overviewFields = [
    { icon: <Building2 size={16} style={{ color: "#2563eb" }} />, label: "Company", value: drive.companyName || "TPObridge" },
    { icon: <FileText size={16} style={{ color: "#2563eb" }} />, label: "Drive Name", value: drive.driveName || "—" },
    { icon: <Users size={16} style={{ color: "#2563eb" }} />, label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
    { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, label: "Mode", value: drive.driveMode || "On-campus" },
    { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Deadline", value: drive.responseDeadline || "—" },
    { icon: <MapPin size={16} style={{ color: "#2563eb" }} />, label: "States", value: "All India" },
    { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, label: "Months", value: "TBD" },
    { icon: <Briefcase size={16} style={{ color: "#2563eb" }} />, label: "Requirements", value: `${requirements.length} role${requirements.length > 1 ? "s" : ""}` },
  ];

 const req = requirements[0];

  return (
    <div className="space-y-5 px-10">

      {/* ── Preview Form Modal ─────────────────────────────────────────── */}
      {showPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(15,10,40,0.55)" }}
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "90vh" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="relative px-6 py-5 flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}
            >
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <X size={14} className="text-white" />
              </button>
              <div className="flex items-center gap-4">
                {drive.logo ? (
                  <img src={drive.logo} className="w-14 h-14 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
                ) : (
                  <div className="w-14 h-14 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-xl"
                    style={{ background: "rgba(255,255,255,0.15)" }}>
                    {(drive.companyName || "T").charAt(0)}
                  </div>
                )}
                <div>
                  <div className="text-white font-bold text-xl leading-tight">{drive.companyName || "TPObridge"}</div>
                  <div className="text-white/70 text-xs mt-1">{drive.driveName || "Campus Drive"}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline || "—"}</span>
                  </div>
                </div>
              </div>
              {/* TPO form label */}
              <div className="mt-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-white/80 text-[11px] font-medium">This is how TPOs will see your drive form</span>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

              {/* Company Description */}
              {drive.companyDescription && (
                <div className="rounded-xl border border-border p-4 bg-gray-50">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
                  <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
                </div>
              )}

              {/* Role cards */}
              {requirements.map((r, idx) => (
                <div key={r.id} className="rounded-xl border border-border overflow-hidden">
                  {/* Role header */}
                  <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
                    <div className="flex items-center gap-2">
                      <Briefcase size={14} style={{ color: "#2563eb" }} />
                      <span className="text-sm font-bold" style={{ color: "#2563eb" }}>
                        Role {idx + 1}: {r.roleTitle || "Untitled Role"}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>
                      {r.employmentType}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    {/* Key stats row */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
                        { label: "Openings", value: r.candidatesNeeded || "—" },
                        { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
                      ].map(({ label, value }) => (
                        <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
                          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
                          <div className="text-sm font-bold text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Eligible Branches */}
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
                      <div className="flex flex-wrap gap-1.5">
                        {r.eligibleBranches.map(b => (
                          <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
                            style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
                        ))}
                      </div>
                    </div>

                    {/* Degree Types */}
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Degree Types</div>
                      <div className="flex flex-wrap gap-1.5">
                        {r.degreeTypes.map(d => (
                          <span key={d} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200"
                            style={{ background: "#dbeafe", color: "#1d4ed8" }}>{d}</span>
                        ))}
                      </div>
                    </div>

                    {/* Academic Requirements */}
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "Min CGPA", value: r.minCGPA },
                          { label: "Backlogs", value: r.backlogs },
                          { label: "Year Gap", value: r.yearGapPolicy },
                          { label: "Min 10th %", value: r.min10th },
                          { label: "Min 12th %", value: r.min12th },
                          { label: "Min Diploma %", value: r.minDiploma },
                        ].map(({ label, value }) => (
                          <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
                            <span className="text-gray-500 font-semibold">{label}</span>
                            <span className="font-bold text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* TPO Interest Form Fields */}
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
                  <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
                  <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields that TPOs will fill when responding</div>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
                    { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
                    { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
                    { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
                    { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
                    { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
                  ].map(({ label, placeholder, required }) => (
                    <div key={label}>
                      <label className="text-xs font-bold text-gray-600 block mb-1">
                        {label} {required && <span className="text-red-500">*</span>}
                      </label>
                      <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">
                        {placeholder}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
              <span className="text-xs text-gray-500 font-medium">Preview only — TPOs see this when they open your drive link</span>
              <button
                onClick={() => setShowPreview(false)}
                className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-all"
                style={{ background: "#2563eb" }}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drive Overview */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Drive Overview</div>
            <div className="text-[11px] text-gray-400">All the key details of your drive at a glance.</div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {overviewFields.map(({ icon, label, value }) => (
            <div key={label} className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                {icon} {label}
              </div>
              <div className="text-sm font-semibold text-gray-900">{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview & Share */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
            <Eye size={16} style={{ color: "#2563eb" }} />
          </div>
          <div className="text-sm font-semibold text-gray-900">Preview & Share</div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {/* Preview Form */}
          <div className="rounded-xl border border-border p-5">
            <div className="text-sm font-semibold text-gray-900 mb-1">Preview Form</div>
            <div className="text-[11px] text-gray-400 mb-4">See how the application form will appear to TPOs.</div>
            <button
              onClick={() => setShowPreview(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-gray-200 text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
              <Eye size={14} /> Preview Form
            </button>
          </div>
          {/* Generate Drive Link */}
          <div className="rounded-xl border border-border p-5">
            <div className="text-sm font-semibold text-gray-900 mb-1">Generate Drive Link</div>
            <div className="text-[11px] text-gray-400 mb-4">Generate and share your drive link with TPOs.</div>
            {linkGenerated ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs font-mono text-gray-600 truncate">
                  https://tpo.app/campus/{(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026
                </div>
                <button
                  onClick={() => navigator.clipboard?.writeText(`https://tpo.app/campus/${(drive.driveName || "drive").toLowerCase().replace(/\s+/g, "-")}-2026`)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-all"
                >
                  <Copy size={13} /> Copy Link
                </button>
              </div>
            ) : (
              <button
                onClick={() => setLinkGenerated(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-all"
                style={{ background: "#2563eb" }}
              >
                <Link2 size={14} /> Generate Drive Link
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Recruiter Contact Information */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
            <Users size={16} style={{ color: "#2563eb" }} />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">
              Recruiter Contact Information <span className="text-[11px] text-gray-400 font-normal">(Optional)</span>
            </div>
            <div className="text-[11px] text-gray-400">These details will be visible to shortlisted colleges.</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5 mt-5">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
              Contact Person Name &amp; Role <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
            </label>
            <input
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-2">
              Contact Email <span className="text-[10px] font-normal text-gray-400">(Optional)</span>
            </label>
            <input
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 mt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={showContact}
            onChange={(e) => setShowContact(e.target.checked)}
            className="w-4 h-4 rounded accent-purple-600"
          />
          <span className="text-xs text-gray-600 font-medium">Show contact details to shortlisted colleges</span>
        </label>
      </div>
    </div>
  );
}
// ─── Campus Drive Wizard ──────────────────────────────────────────────────────

function CampusDriveWizard({ onViewResponses, onLaunch }: { onViewResponses: () => void; onLaunch: (drive: DriveDetails, requirements: Requirement[]) => void }) {
  const [step, setStep] = useState<Step>(1);
  const [savedDraft, setSavedDraft] = useState(false);
  const [showLinksModal, setShowLinksModal] = useState(false);
   const [attempted, setAttempted] = useState(false);
  const [drive, setDrive] = useState<DriveDetails>({
    companyName: "Company Pending", driveName: "", companyDescription: "TPObridge is a SaaS platform for Employers and Colleges to connect for seamless campus hiring!",
    driveMode: "On-campus", responseDeadline: "", logo: null,
  });
  const [requirements, setRequirements] = useState<Requirement[]>([defaultRequirement()]);
  const [messages, setMessages] = useState<Messages>({ preForm: "", postSubmission: "", whatNext: "" });

  const stepTitles: Record<Step, { title: string; subtitle: string }> = {
    1: { title: "Campus Drive Creation", subtitle: "Create and configure your hiring drive" },
    2: { title: "Job Requirements", subtitle: "Add one or more roles for this drive. TPOs respond to all roles in one form." },
    3: { title: "TPO Messages", subtitle: "Write messages that TPOs will see. Use tokens like {{college_name}} for personalization." },
    4: { title: "Drive Summary", subtitle: "Review your drive before launching." },
  };

  const handleSaveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

  return (
    <>
      {/* My Created Links modal */}
      {showLinksModal && <MyCreatedLinksModal onClose={() => setShowLinksModal(false)} />}

      <div className="px-10 py-5">
        <button onClick={() => step > 1 && setStep((step - 1) as Step)}
          className={`flex items-center gap-1.5 text-sm mb-3 transition-all ${step > 1 ? "text-blue-600 hover:text-blue-800" : "opacity-0 pointer-events-none"}`}>
          <ArrowLeft size={14} /> Back to {step === 2 ? "Drive Details" : step === 3 ? "Requirements" : "Messages"}
        </button>

        {/* Page header — with My Created Links button on Step 1 */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{stepTitles[step].title}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{stepTitles[step].subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* My Created Links button — only on Step 1 (Drive Details) */}
            {step === 1 && (
              <button
                onClick={() => setShowLinksModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
                style={{ background: "#2563eb" }}
              >
                <Link2 size={15} /> My Created Links
              </button>
            )}
            <span className="text-xs text-muted-foreground">Step {step} of 3</span>
            <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${(step / 3) * 100}%`, background: "#2563eb" }} />
            </div>
          </div>
        </div>

        <div className="mb-6"><StepBar step={step} /></div>

        {/* Content area — full width on Step 1, side panel on Steps 2 & 3 */}
        <div className={`flex gap-5 items-start ${step === 1 ? "" : ""}`}>
          <div className="flex-1 min-w-0">

{step === 1 && <Step1 drive={drive} setDrive={setDrive} submitted={attempted} />}
{step === 2 && <Step2 requirements={requirements} setRequirements={setRequirements} submitted={attempted} />}
            {step === 3 && <Step3 messages={messages} setMessages={setMessages} drive={drive} req={requirements[0]} />}
            {step === 4 && <Step4 drive={drive} requirements={requirements} />}
          </div>
          
        </div>

        <div className="flex items-center justify-between mt-6 pt-5 border-t border-border">
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground" onClick={onViewResponses}>
            <Eye size={14} /> View Responses
          </button>
          <div className="flex items-center gap-3">
            <button onClick={handleSaveDraft}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${savedDraft ? "border-green-300 text-green-700 bg-green-50" : "border-border text-muted-foreground hover:border-blue-300 hover:text-blue-600"}`}>
              {savedDraft ? <Check size={14} strokeWidth={3} /> : <Save size={14} />}
              {savedDraft ? "Saved!" : "Save Draft"}
            </button>
          <button
              onClick={() => {
                if (step === 1) {
                  if (!drive.driveName || !drive.driveMode || !drive.responseDeadline) {
                    setAttempted(true);
                    return;
                  }
                  setAttempted(false);
                }
                if (step === 2) {
                  const r = requirements[0];
                  const invalid = requirements.some(r =>
                    !r.roleTitle || !r.employmentType || !r.ctcStipend || !r.candidatesNeeded ||
                    r.yearOfPassing.length === 0 || r.eligibleBranches.length === 0 || r.degreeTypes.length === 0
                  );
                  if (invalid) { setAttempted(true); return; }
                  setAttempted(false);
                }
                step < 4 ? setStep((step + 1) as Step) : onLaunch(drive, requirements);
              }}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
              style={{ background: step === 4 ? "linear-gradient(135deg,#059669,#1d4ed8)" : "#2563eb" }}>
              {step === 4 ? "Finish & Launch 🚀" : step === 3 ? "Continue to Drive Summary →" : step === 2 ? "Continue to Messages →" : "Continue to Requirements →"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Drive Success Screen ─────────────────────────────────────────────────────

function DriveSuccessScreen({
  drive,
  requirements,
  onViewDashboard,
  onViewForm,
  onCreateAnother,
}: {
  drive: DriveDetails;
  requirements: Requirement[];
  onViewDashboard: () => void;
  onViewForm: () => void;
  onCreateAnother: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [showFormPreview, setShowFormPreview] = useState(false);

  const driveSlug = (drive.driveName || drive.companyName || "campus-drive")
    .toLowerCase().replace(/\s+/g, "-").slice(0, 32);
  const driveLink = `https://tpo.app/campus/${driveSlug}-2026`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(driveLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-6 py-10">

      {/* ── Full Form Preview Modal ── */}
      {showFormPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(15,10,40,0.55)" }}
          onClick={() => setShowFormPreview(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "92vh" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative px-6 py-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a 0%,#2563eb 100%)" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {drive.logo ? (
                    <img src={drive.logo} className="w-12 h-12 rounded-xl border-4 border-white/40 object-contain bg-white p-1" alt="logo" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl border-4 border-white/40 flex items-center justify-center text-white font-bold text-lg" style={{ background: "rgba(255,255,255,0.15)" }}>
                      {(drive.companyName || "T").charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="text-white font-bold text-lg leading-tight">{drive.companyName || "Your Company"}</div>
                    <div className="text-white/70 text-xs mt-0.5">{drive.driveName || "Campus Drive"}</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
                      {drive.responseDeadline && <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setShowFormPreview(false); onViewDashboard(); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white border border-white/30 hover:bg-white/20 transition"
                  >
                    <Edit3 size={12} /> Edit Drive
                  </button>
                  <button onClick={() => setShowFormPreview(false)} className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
                    <X size={14} className="text-white" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-white/80 text-[11px] font-medium">Live drive form · TPOs see this when they open your link</span>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
              {drive.companyDescription && (
                <div className="rounded-xl border border-border p-4 bg-gray-50">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">About the Company</div>
                  <p className="text-sm text-gray-800 leading-relaxed">{drive.companyDescription}</p>
                </div>
              )}
              {requirements.map((r, idx) => (
                <div key={r.id} className="rounded-xl border border-border overflow-hidden">
                  <div className="px-5 py-3 flex items-center justify-between" style={{ background: "#dbeafe" }}>
                    <div className="flex items-center gap-2">
                      <Briefcase size={14} style={{ color: "#2563eb" }} />
                      <span className="text-sm font-bold" style={{ color: "#2563eb" }}>Role {idx + 1}: {r.roleTitle || "Untitled Role"}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white" style={{ background: "#2563eb" }}>{r.employmentType}</span>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "CTC / Stipend", value: r.ctcStipend ? `₹${r.ctcStipend} LPA` : "—" },
                        { label: "Openings", value: r.candidatesNeeded || "—" },
                        { label: "Batch (YOP)", value: r.yearOfPassing.join(", ") || "—" },
                      ].map(({ label, value }) => (
                        <div key={label} className="rounded-lg border border-border p-3 bg-gray-50">
                          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
                          <div className="text-sm font-bold text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Eligible Branches</div>
                      <div className="flex flex-wrap gap-1.5">
                        {r.eligibleBranches.map(b => (
                          <span key={b} className="px-2.5 py-1 rounded-full text-xs font-semibold border border-blue-200" style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Academic Requirements</div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "Min CGPA", value: r.minCGPA },
                          { label: "Backlogs", value: r.backlogs },
                          { label: "Year Gap", value: r.yearGapPolicy },
                          { label: "Min 10th %", value: r.min10th },
                          { label: "Min 12th %", value: r.min12th },
                          { label: "Min Diploma %", value: r.minDiploma },
                        ].map(({ label, value }) => (
                          <div key={label} className="flex justify-between items-center px-3 py-2 rounded-lg bg-gray-50 border border-border text-xs">
                            <span className="text-gray-500 font-semibold">{label}</span>
                            <span className="font-bold text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="px-5 py-3 border-b border-border" style={{ background: "#eff6ff" }}>
                  <div className="text-sm font-bold text-gray-900">TPO Interest Form</div>
                  <div className="text-[11px] text-gray-500 font-medium mt-0.5">Fields TPOs fill when responding to your drive</div>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { label: "College Name", placeholder: "e.g. IIT Bombay", required: true },
                    { label: "TPO Name", placeholder: "e.g. Dr. Ramesh Iyer", required: true },
                    { label: "Official Email", placeholder: "tpo@college.ac.in", required: true },
                    { label: "Phone Number", placeholder: "+91 98765 43210", required: true },
                    { label: "Total Eligible Students", placeholder: "e.g. 120", required: true },
                    { label: "NAAC Grade", placeholder: "e.g. A+", required: false },
                  ].map(({ label, placeholder, required }) => (
                    <div key={label}>
                      <label className="text-xs font-bold text-gray-600 block mb-1">{label} {required && <span className="text-red-500">*</span>}</label>
                      <div className="w-full px-3 py-2.5 rounded-lg border border-border bg-gray-50 text-sm text-gray-400">{placeholder}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 px-6 py-4 border-t border-border flex items-center justify-between bg-white">
              <span className="text-xs text-gray-500 font-medium">Preview · TPOs see this when they open your link</span>
              <div className="flex gap-2">
                <button
                  onClick={() => { setShowFormPreview(false); onViewDashboard(); }}
                  className="px-4 py-2 rounded-xl text-sm font-semibold border border-border text-gray-700 hover:bg-gray-50 transition flex items-center gap-1.5"
                >
                  <Edit3 size={13} /> Edit Drive
                </button>
                <button onClick={() => setShowFormPreview(false)} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition" style={{ background: "#2563eb" }}>
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Success Card ── */}
      <div className="w-full max-w-2xl">
        {/* Hero success banner */}
        <div
          className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl mb-5"
          style={{ background: "linear-gradient(135deg,#0f766e 0%,#0369a1 50%,#1d4ed8 100%)" }}
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-30" style={{ background: "#34d399" }} />
          <div className="absolute -bottom-20 -left-12 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#60a5fa" }} />
          <div className="relative">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4" style={{ background: "rgba(255,255,255,0.18)" }}>
              <Check size={12} /> DRIVE LAUNCHED SUCCESSFULLY
            </div>
            {/* Logo + title */}
            <div className="flex items-center gap-4 mb-3">
              {drive.logo ? (
                <img src={drive.logo} className="w-16 h-16 rounded-2xl border-4 border-white/30 object-contain bg-white p-1" alt="logo" />
              ) : (
                <div className="w-16 h-16 rounded-2xl border-4 border-white/30 flex items-center justify-center text-2xl font-extrabold" style={{ background: "rgba(255,255,255,0.15)" }}>
                  {(drive.companyName || "T").charAt(0)}
                </div>
              )}
              <div>
                <h2 className="text-3xl font-extrabold leading-tight">Your campus drive is live!</h2>
                <p className="text-white/75 text-sm mt-1">
                  <strong>{drive.driveName || "Your drive"}</strong> for the <strong>{requirements[0]?.roleTitle || "role"}</strong> at <strong>{drive.companyName}</strong> has been published. Share the link with TPOs to start receiving college responses.
                </p>
              </div>
            </div>

            {/* Link row */}
            <div className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-white/20" style={{ background: "rgba(255,255,255,0.12)" }}>
              <Link2 size={15} className="text-white/70 flex-shrink-0" />
              <span className="flex-1 text-sm font-mono truncate text-white/90">{driveLink}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition"
                style={{ background: "white", color: "#0369a1" }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { icon: <Briefcase size={18} style={{ color: "#2563eb" }} />, label: "ROLES POSTED", value: String(requirements.length), bg: "#eff6ff" },
            { icon: <MapPin size={18} style={{ color: "#059669" }} />, label: "DRIVE MODE", value: drive.driveMode, bg: "#f0fdf4" },
            { icon: <Clock size={18} style={{ color: "#d97706" }} />, label: "RESPONSE DEADLINE", value: drive.responseDeadline || "Open", bg: "#fffbeb" },
          ].map(({ icon, label, value, bg }) => (
            <div key={label} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>{icon}</div>
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</div>
                <div className="text-sm font-bold text-gray-900 mt-0.5">{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA cards */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          {/* View Live Form */}
          <button
            onClick={() => setShowFormPreview(true)}
            className="flex flex-col items-start p-5 rounded-2xl border-2 border-blue-100 hover:border-blue-300 transition-all text-left shadow-sm"
            style={{ background: "linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)" }}
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: "#2563eb" }}>
              <FileText size={20} className="text-white" />
            </div>
            <div className="text-base font-bold text-gray-900">View Live Form</div>
            <div className="text-xs text-gray-500 mt-1 leading-relaxed">Track college responses, view TPO submissions and manage your drive pipeline.</div>
            <div className="flex items-center gap-1 mt-3 text-sm font-semibold" style={{ color: "#2563eb" }}>
              Open Responses <ChevronRight size={14} />
            </div>
          </button>

          {/* View Dashboard */}
          <button
            onClick={onViewDashboard}
            className="flex flex-col items-start p-5 rounded-2xl border-2 border-purple-100 hover:border-purple-300 transition-all text-left shadow-sm"
            style={{ background: "linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)" }}
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <BarChart2 size={20} className="text-white" />
            </div>
            <div className="text-base font-bold" style={{ color: "#4f46e5" }}>View Dashboard</div>
            <div className="text-xs mt-1 leading-relaxed" style={{ color: "#6d28d9" }}>Get an overview of all your active drives, applicants, offers and analytics.</div>
            <div className="flex items-center gap-1 mt-3 text-sm font-semibold" style={{ color: "#7c3aed" }}>
              Open Dashboard <ChevronRight size={14} />
            </div>
          </button>
        </div>

        {/* Create another */}
        <div className="flex justify-center">
          <button
            onClick={onCreateAnother}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 shadow-sm transition"
          >
            <Plus size={16} /> Create Another Drive
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── College Response Form Page ────────────────────────────────────────────────

function CollegeResponseFormPage({
  drive,
  requirements,
  onBack,
  onViewDashboard,
}: {
  drive: DriveDetails;
  requirements: Requirement[];
  onBack: () => void;
  onViewDashboard: () => void;
}) {
  const INDIAN_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Puducherry"];
  const NAAC_GRADES = ["A++", "A+", "A", "B++", "B+", "B", "C", "Not Accredited"];
  const COLLEGE_TYPES = ["Government", "Private Aided", "Private Unaided", "Deemed University", "Autonomous"];

  const [collegeName, setCollegeName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [collegeType, setCollegeType] = useState("");
  const [naacGrade, setNaacGrade] = useState("");
  const [affiliatedUniversity, setAffiliatedUniversity] = useState("");
  const [tpoName, setTpoName] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [whatsapp, setWhatsapp] = useState(false);
  const [prevCompanies, setPrevCompanies] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [eligibleCounts, setEligibleCounts] = useState<Record<string, string>>({});
  const [editMode, setEditMode] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setEditMode(false);
  };

  const fieldClass = () =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition ${
      editMode ? "bg-white border-gray-200 text-gray-900" : "bg-gray-50 border-gray-100 text-gray-700"
    }`;

  if (submitted) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-lg text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl" style={{ background: "linear-gradient(135deg,#059669,#2563eb)" }}>
            <Check size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Response Submitted!</h2>
          <p className="text-sm text-gray-500 mb-6">{collegeName || "Your college"} has been registered for <strong>{drive.driveName || drive.companyName}</strong>. The recruitment team will reach out soon.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setSubmitted(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">Edit Response</button>
            <button onClick={onViewDashboard} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition" style={{ background: "#2563eb" }}>View Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full" style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #f9fafb 60%, #f0fdf4 100%)" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between px-10 py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 transition font-medium">
            <ArrowLeft size={13} /> Back
          </button>
          <div className="w-px h-4 bg-gray-200" />
          <span className="text-xs font-semibold text-gray-700">{drive.driveName || "Campus Drive"}</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white" style={{ background: "#2563eb" }}>LIVE</span>
        </div>
        <div className="flex items-center gap-2">
          {editMode ? (
            <>
              <button onClick={() => setEditMode(false)} className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition">Preview</button>
              <button onClick={handleSubmit} className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition hover:opacity-90" style={{ background: "#2563eb" }}>
                Submit Response <ChevronRight size={12} />
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setEditMode(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition">
                <Edit3 size={11} /> Edit
              </button>
              <button onClick={handleSubmit} className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition hover:opacity-90" style={{ background: "#059669" }}>
                <Check size={11} /> Confirm & Submit
              </button>
            </>
          )}
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #4f46e5 100%)" }}>
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#60a5fa" }} />
        <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full blur-3xl opacity-10" style={{ background: "#a78bfa" }} />
        <div className="relative px-10 py-8">
          <div className="flex items-start gap-5">
            {drive.logo ? (
              <img src={drive.logo} className="w-16 h-16 rounded-2xl border-4 border-white/30 object-contain bg-white/10 p-1.5 flex-shrink-0" alt="logo" />
            ) : (
              <div className="w-16 h-16 rounded-2xl border-4 border-white/30 flex items-center justify-center text-2xl font-extrabold text-white flex-shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
                {(drive.companyName || "T").charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white/70 text-xs font-medium">Campus Drive by</span>
                <span className="text-white font-bold text-base">{drive.companyName || "Company"}</span>
              </div>
              <h1 className="text-white text-2xl font-extrabold leading-tight mb-2">{drive.driveName || "Campus Placement Drive 2026"}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 text-white">{drive.driveMode}</span>
                {drive.responseDeadline && (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 text-white">Deadline: {drive.responseDeadline}</span>
                )}
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-400/30 text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" /> Accepting Responses
                </span>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20">
            <AlertCircle size={13} className="text-white/70 flex-shrink-0 mt-0.5" />
            <p className="text-white/75 text-[11px] leading-relaxed">
              This drive is managed securely through TPOBridge. Your college's data is only shared with {drive.companyName || "this company"} and will not be used for any other purpose.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Open Roles */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>1</div>
            <h2 className="text-base font-bold text-gray-900">Open Roles in This Drive</h2>
          </div>
          <div className="px-6 py-4 space-y-3">
            {requirements.map((r, idx) => (
              <div key={r.id} className="flex items-start gap-4 p-4 rounded-xl border border-indigo-100 bg-indigo-50/40">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#dbeafe" }}>
                  <Briefcase size={15} style={{ color: "#2563eb" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-bold text-gray-900 text-sm">{r.roleTitle || `Role ${idx + 1}`}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-white" style={{ background: "#2563eb" }}>{r.employmentType}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-500">
                    <span>YOP: {r.yearOfPassing.join(", ")}</span>
                    <span>Min CGPA: {r.minCGPA}</span>
                    <span>Branches: {r.eligibleBranches.join(", ")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* College Details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>2</div>
            <h2 className="text-base font-bold text-gray-900 flex-1">College Details</h2>
            {!editMode && <button onClick={() => setEditMode(true)} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition"><Edit3 size={11} /> Edit</button>}
          </div>
          <div className="px-6 py-5 space-y-4">
            <div>
              <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">COLLEGE NAME <span className="text-red-400">*</span></label>
              <input value={collegeName} onChange={e => setCollegeName(e.target.value)} disabled={!editMode} placeholder="e.g. IIT Bombay" className={fieldClass()} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">CITY <span className="text-red-400">*</span></label>
                <input value={city} onChange={e => setCity(e.target.value)} disabled={!editMode} placeholder="e.g. Mumbai" className={fieldClass()} />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">STATE <span className="text-red-400">*</span></label>
                <select value={state} onChange={e => setState(e.target.value)} disabled={!editMode} className={fieldClass()}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">COLLEGE TYPE <span className="text-red-400">*</span></label>
                <select value={collegeType} onChange={e => setCollegeType(e.target.value)} disabled={!editMode} className={fieldClass()}>
                  <option value="">Select type</option>
                  {COLLEGE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">NAAC GRADE</label>
                <select value={naacGrade} onChange={e => setNaacGrade(e.target.value)} disabled={!editMode} className={fieldClass()}>
                  <option value="">Select grade</option>
                  {NAAC_GRADES.map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">AFFILIATED UNIVERSITY</label>
              <input value={affiliatedUniversity} onChange={e => setAffiliatedUniversity(e.target.value)} disabled={!editMode} placeholder="e.g. Mumbai University" className={fieldClass()} />
            </div>
          </div>
        </div>

        {/* TPO Contact Details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>3</div>
            <h2 className="text-base font-bold text-gray-900">TPO Contact Details</h2>
          </div>
          <div className="px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">YOUR NAME <span className="text-red-400">*</span></label>
                <input value={tpoName} onChange={e => setTpoName(e.target.value)} disabled={!editMode} placeholder="Dr. / Mr. / Ms." className={fieldClass()} />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">DESIGNATION</label>
                <input value={designation} onChange={e => setDesignation(e.target.value)} disabled={!editMode} placeholder="Training & Placement Officer" className={fieldClass()} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">OFFICIAL EMAIL <span className="text-red-400">*</span></label>
                <input type="email" value={officialEmail} onChange={e => setOfficialEmail(e.target.value)} disabled={!editMode} className={fieldClass()} />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">MOBILE NUMBER <span className="text-red-400">*</span></label>
                <input type="tel" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} disabled={!editMode} className={fieldClass()} />
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex-1">
                <div className="text-xs font-semibold text-gray-700">WhatsApp available on this number</div>
                <div className="text-[11px] text-gray-400 mt-0.5">Employers may contact you on WhatsApp for quick coordination</div>
              </div>
              <button
                onClick={() => editMode && setWhatsapp(v => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 mt-0.5 ${whatsapp ? "bg-indigo-600" : "bg-gray-200"}`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${whatsapp ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Eligible Students per role */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>4</div>
            <h2 className="text-base font-bold text-gray-900">Eligible Students <span className="text-sm font-normal text-gray-400">(per role)</span></h2>
          </div>
          <div className="px-6 py-5 space-y-4">
            {requirements.map((r, idx) => (
              <div key={r.id} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ background: "#6c5ce7" }} />
                  <span className="text-sm font-semibold text-gray-800">{r.roleTitle || `Role ${idx + 1}`}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">NO. OF ELIGIBLE STUDENTS</label>
                    <input type="number" value={eligibleCounts[r.id] || ""} onChange={e => setEligibleCounts(prev => ({ ...prev, [r.id]: e.target.value }))} disabled={!editMode} placeholder="e.g. 120" className={fieldClass()} />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">AVAILABLE BRANCHES</label>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {r.eligibleBranches.map(b => (
                        <span key={b} className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-indigo-200" style={{ background: "#ede9fe", color: "#4f46e5" }}>{b}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}>5</div>
            <h2 className="text-base font-bold text-gray-900">Additional Information</h2>
          </div>
          <div className="px-6 py-5 space-y-4">
            <div>
              <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">PREVIOUS COMPANIES THAT VISITED</label>
              <input value={prevCompanies} onChange={e => setPrevCompanies(e.target.value)} disabled={!editMode} placeholder="e.g. TCS, Wipro, Cognizant (comma separated)" className={fieldClass()} />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">MESSAGE TO {(drive.companyName || "COMPANY").toUpperCase()} RECRUITMENT TEAM</label>
              <textarea value={additionalMessage} onChange={e => setAdditionalMessage(e.target.value)} disabled={!editMode} rows={4} placeholder="Any additional information about your college or batch..." className={`${fieldClass()} resize-none`} />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pb-8">
          <button onClick={handleSubmit} className="w-full py-4 rounded-2xl text-white font-bold text-base shadow-xl hover:opacity-90 transition flex items-center justify-center gap-2" style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>
            Submit Response to {drive.companyName || "Company"} →
          </button>
          <p className="text-center text-[11px] text-gray-400 mt-3">
            By submitting, you agree to TPOBridge's <span className="text-indigo-500 cursor-pointer hover:underline">Terms of Use</span> and <span className="text-indigo-500 cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Placeholder Page ─────────────────────────────────────────────────────────

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-24">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#dbeafe" }}>
        <BarChart2 size={28} style={{ color: "#2563eb" }} />
      </div>
      <div className="text-lg font-semibold text-foreground mb-1">{title}</div>
      <div className="text-sm text-muted-foreground">This page is coming soon.</div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function CampusDashboard() {
  const [activePage, setActivePage] = useState<Page>("campus-drive");
  const [launchedDrive, setLaunchedDrive] = useState<DriveDetails | null>(null);
  const [launchedRequirements, setLaunchedRequirements] = useState<Requirement[]>([]);
  const [allCreatedDrives, setAllCreatedDrives] = useState<CreatedDriveEntry[]>([]);
  const [viewFormDrive, setViewFormDrive] = useState<{ drive: DriveDetails; requirements: Requirement[] } | null>(null);

  const handleLaunch = (drive: DriveDetails, requirements: Requirement[]) => {
    setLaunchedDrive(drive);
    setLaunchedRequirements(requirements);
    // Add to created drives list for dropdown
    const newEntry: CreatedDriveEntry = {
      id: `d-${Date.now()}`,
      name: drive.driveName || drive.companyName || "Unnamed Drive",
      role: requirements[0]?.roleTitle || "Multiple Roles",
      date: drive.responseDeadline || "Open",
      mode: drive.driveMode,
    };
    setAllCreatedDrives(prev => [newEntry, ...prev]);
    setActivePage("launch-success");
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto relative"
          style={{ background: "radial-gradient(1200px 600px at -10% -10%, #dbeafe 0%, transparent 60%), radial-gradient(900px 500px at 110% 10%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f5f6fb 0%,#eff6ff 100%)" }}>
{activePage === "dashboard" && <DashboardPage setActivePage={setActivePage} />}
          {activePage === "campus-drive" && (
            <CampusDriveWizard
              onViewResponses={() => setActivePage("drive-responses")}
              onLaunch={handleLaunch}
            />
          )}
          {activePage === "launch-success" && launchedDrive && (
            <DriveSuccessScreen
              drive={launchedDrive}
              requirements={launchedRequirements}
              onViewDashboard={() => setActivePage("drive-responses")}
              onViewForm={() => {
                setViewFormDrive({ drive: launchedDrive, requirements: launchedRequirements });
                setActivePage("view-form");
              }}
              onCreateAnother={() => { setLaunchedDrive(null); setActivePage("campus-drive"); }}
            />
          )}
          {activePage === "drive-responses" && (
            <DriveResponsesPage onCreateDrive={() => setActivePage("campus-drive")} createdDrives={allCreatedDrives} />
          )}
          {activePage === "view-form" && viewFormDrive && (
            <CollegeResponseFormPage
              drive={viewFormDrive.drive}
              requirements={viewFormDrive.requirements}
              onBack={() => setActivePage("launch-success")}
              onViewDashboard={() => setActivePage("drive-responses")}
            />
          )}
{activePage === "dashboard" && <DashboardPage setActivePage={setActivePage} />}
          {activePage === "job-post" && <JobPostWizard />}
{activePage === "job-responses" && <JobPostResponsesPage />}
{activePage === "outbound" && <CampusOutboundLinksPage />}
          {activePage === "hiring-requests" && <HiringRequestsPage />}
{activePage === "profiles" && <ProfileSettingPage />}
        </main>
      </div>
    </div>
  );
}